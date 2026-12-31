/**
 * DeveloperBee Hero 3D Mascot & Hex-Cell Interactive Stage
 * Lazy-loaded ES module. Falls back silently to static poster on reduced-motion,
 * saveData, low-memory (<4GB), or no WebGL2.
 *
 * Public API:
 *   window.DBBee = { setState(name), flyTo(elOrSelector), dock(), getState(), ready }
 * Global event:
 *   window.dispatchEvent(new CustomEvent('bee:fly', { detail: { target: '#section-id' } }))
 */

const VALID_STATES = new Set(['idle', 'listening', 'thinking', 'talking', 'flying', 'landed']);

let resolveReady;
const readyPromise = new Promise((res) => {
  resolveReady = res;
});

let currentState = 'idle';
let controller = null;

function shouldSkipWebGL() {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return true;
  }
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn && conn.saveData) return true;
  if (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory < 4) return true;
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2', { alpha: true, antialias: false });
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_lose_context');
    if (ext) ext.loseContext();
  } catch {
    return true;
  }
  return false;
}

const DBBee = {
  ready: readyPromise,
  getState() {
    return currentState;
  },
  setState(name) {
    if (!VALID_STATES.has(name)) return;
    currentState = name;
    if (controller) controller.setState(name);
  },
  flyTo(elOrSelector) {
    if (controller) return controller.flyTo(elOrSelector);
    return Promise.resolve(false);
  },
  dock() {
    if (controller) return controller.dock();
    return Promise.resolve(false);
  },
};

window.DBBee = DBBee;

window.addEventListener('bee:fly', (ev) => {
  const target = ev && ev.detail && ev.detail.target;
  if (target) DBBee.flyTo(target);
});

async function bootBee3D() {
  const stage = document.getElementById('beeStage') || document.querySelector('[data-bee-stage]');
  if (!stage || stage.dataset.beeWebgl === 'off' || shouldSkipWebGL()) {
    resolveReady(false);
    return;
  }

  let THREE, GLTFLoader, RoomEnvironment;
  try {
    const [threeMod, loaderMod, envMod] = await Promise.all([
      import('../vendor/three/three.module.min.js'),
      import('./lib/GLTFLoader.js'),
      import('./lib/RoomEnvironment.js'),
    ]);
    THREE = threeMod;
    GLTFLoader = loaderMod.GLTFLoader;
    RoomEnvironment = envMod.RoomEnvironment;
  } catch (err) {
    console.warn('[DBBee] Failed to load Three.js modules; keeping poster.', err);
    resolveReady(false);
    return;
  }

  // Ensure stage can position an overlay canvas
  const stageStyle = getComputedStyle(stage);
  if (stageStyle.position === 'static') {
    stage.style.position = 'relative';
  }

  // Stage canvas (sized strictly to the upper area above .rd-hex-cells so the bee never overlaps hex buttons)
  const canvas = document.createElement('canvas');
  canvas.className = 'rd-bee-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '1',
    opacity: '0',
    transition: 'opacity 360ms ease',
  });
  stage.appendChild(canvas);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    canvas.remove();
    console.warn('[DBBee] WebGLRenderer init failed; keeping poster.', err);
    resolveReady(false);
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0.26, 0.28, 5.1);
  camera.lookAt(0, 0.08, 0);

  // Studio environment + cinematic lighting (warm key, teal rim, honey back, lilac fill)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.58;
  pmrem.dispose();

  scene.add(new THREE.HemisphereLight('#DDF6F5', '#101828', 0.55));

  const keyLight = new THREE.DirectionalLight('#FFE8B0', 1.85);
  keyLight.position.set(2.4, 3.2, 3.5);
  scene.add(keyLight);

  const tealRim = new THREE.DirectionalLight('#1FA7A2', 2.0);
  tealRim.position.set(-2.8, 1.5, -2.4);
  scene.add(tealRim);

  const honeyRim = new THREE.PointLight('#FFB400', 1.35, 8);
  honeyRim.position.set(2.2, -0.35, -1.5);
  scene.add(honeyRim);

  const lilacFill = new THREE.DirectionalLight('#C9C2F5', 0.6);
  lilacFill.position.set(-2.4, -0.8, 2.1);
  scene.add(lilacFill);

  // --- WebGL Glass Effect: floating refractive hex panel behind the bee ---
  const glassGroup = new THREE.Group();
  glassGroup.position.set(0, 0.02, -0.95);
  scene.add(glassGroup);

  const hexShape = new THREE.Shape();
  const hexRadius = 1.18;
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    const x = hexRadius * Math.cos(angle);
    const y = hexRadius * Math.sin(angle);
    if (i === 0) hexShape.moveTo(x, y);
    else hexShape.lineTo(x, y);
  }
  hexShape.closePath();

  const hexGeo = new THREE.ExtrudeGeometry(hexShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  hexGeo.translate(0, 0, -0.04);

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#145E60'),
    opacity: 0.22,
    transparent: true,
    depthWrite: false,
    roughness: 0.08,
    metalness: 0.12,
    ior: 1.5,
    reflectivity: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.35,
  });
  const hexGlass = new THREE.Mesh(hexGeo, glassMat);
  glassGroup.add(hexGlass);

  // Crisp glowing honey-pollen rim around the glass hex
  const hexEdges = new THREE.EdgesGeometry(hexGeo, 25);
  const hexLine = new THREE.LineSegments(
    hexEdges,
    new THREE.LineBasicMaterial({ color: '#FFE39A', transparent: true, opacity: 0.34 })
  );
  glassGroup.add(hexLine);

  // --- Soft contact shadow underneath the bee ---
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const sctx = shadowCanvas.getContext('2d');
  const sg = sctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  sg.addColorStop(0, 'rgba(6, 14, 24, 0.55)');
  sg.addColorStop(0.55, 'rgba(6, 14, 24, 0.20)');
  sg.addColorStop(1, 'rgba(6, 14, 24, 0)');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 128, 128);

  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.75, 1.75),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0, -1.16, 0.05);
  scene.add(shadowPlane);

  // --- Load bee.glb ---
  const beeContainer = new THREE.Group();
  scene.add(beeContainer);

  let beeModel = null;
  let nodes = {};
  let mixer = null;
  const actions = {};

  try {
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync('/static/bee3d/bee.glb');
    beeModel = gltf.scene;
    beeContainer.add(beeModel);

    // Index named nodes for procedural micro-animation
    for (const name of ['Bee', 'Body', 'Head', 'EyeL', 'EyeR', 'AntennaL', 'AntennaR', 'WingL1', 'WingL2', 'WingR1', 'WingR2', 'Legs']) {
      const found = beeModel.getObjectByName(name);
      if (found) nodes[name] = found;
    }

    if (gltf.animations && gltf.animations.length) {
      mixer = new THREE.AnimationMixer(beeModel);
      for (const clip of gltf.animations) {
        actions[clip.name] = mixer.clipAction(clip);
      }
      if (actions.idle) actions.idle.play();
    }
  } catch (err) {
    console.warn('[DBBee] Failed to load bee.glb; keeping poster.', err);
    canvas.remove();
    renderer.dispose();
    resolveReady(false);
    return;
  }

  // --- Resize handling ---
  const hexNavInStage = stage.querySelector('.rd-hex-cells');
  let stageWidth = Math.max(stage.clientWidth, 240);
  let stageHeight = Math.max(stage.clientHeight, 240);
  let isOverlayMode = false;

  function resize() {
    if (isOverlayMode) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.set(0, 0, 5.2);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      return;
    }

    stageWidth = Math.max(stage.clientWidth, 240);
    // Keep canvas strictly above .rd-hex-cells when the nav lives inside #beeStage
    let availH = Math.max(stage.clientHeight, 240);
    if (hexNavInStage && hexNavInStage.offsetTop > 120) {
      availH = Math.max(180, hexNavInStage.offsetTop - 8);
    }
    stageHeight = availH;

    canvas.style.width = `${stageWidth}px`;
    canvas.style.height = `${stageHeight}px`;

    renderer.setSize(stageWidth, stageHeight, false);
    const aspect = stageWidth / stageHeight;
    camera.aspect = aspect;

    // Fit bee + antennae + wings + hex glass with generous margin at every viewport aspect
    const halfFovTan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const minZVert = 1.62 / halfFovTan;
    const minZHoriz = 1.62 / (halfFovTan * aspect);
    camera.position.set(0.22, 0.24, Math.max(minZVert, minZHoriz, 5.3));
    camera.lookAt(0, 0.08, 0);
    camera.updateProjectionMatrix();
  }
  resize();

  const ro = new ResizeObserver(() => resize());
  ro.observe(stage);
  if (hexNavInStage) ro.observe(hexNavInStage);
  window.addEventListener('resize', resize, { passive: true });

  // --- Interactive Hex-Cell Game & Pointer Tracking ---
  const heroRoot = stage.closest('#hero, .rd-hero') || document;
  const hexCells = Array.from(heroRoot.querySelectorAll('.rd-hex-cells .rd-hex'));

  const targetPos = new THREE.Vector3(0, 0.04, 0);
  const currentPos = new THREE.Vector3(0, 0.04, 0);
  const lookTarget = new THREE.Vector2(0, 0);
  const lookCurrent = new THREE.Vector2(0, 0);

  let hoveredCell = null;
  let pointerActive = false;
  let lastPointerTime = 0;
  let patrolIndex = 0;
  let patrolTimer = 0;

  function elementToStageWorld(el) {
    const canvasRect = canvas.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    if (!canvasRect.width || !canvasRect.height) return new THREE.Vector3(0, 0.06, 0);
    const nx = ((elRect.left + elRect.width / 2) - canvasRect.left) / canvasRect.width;
    const ny = ((elRect.top + elRect.height / 2) - canvasRect.top) / canvasRect.height;
    // Clamp gently inside upper canvas bounds so the bee dips eagerly toward hovered cells without clipping
    const cx = THREE.MathUtils.clamp((nx - 0.5) * 1.45, -0.68, 0.68);
    const cy = THREE.MathUtils.clamp((0.5 - ny) * 0.75, -0.22, 0.28);
    return new THREE.Vector3(cx, cy, 0.14);
  }

  function screenPxToOverlayWorld(px, py) {
    const nx = (px / window.innerWidth) * 2 - 1;
    const ny = -(py / window.innerHeight) * 2 + 1;
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const halfH = Math.tan(vFov / 2) * camera.position.z;
    const halfW = halfH * camera.aspect;
    return new THREE.Vector3(nx * halfW, ny * halfH, 0.35);
  }

  function onPointerMove(ev) {
    if (isOverlayMode) return;
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (ev.clientX - rect.left) / rect.width;
    const ny = (ev.clientY - rect.top) / rect.height;
    if (nx < -0.35 || nx > 1.35 || ny < -0.35 || ny > 1.35) return;

    pointerActive = true;
    lastPointerTime = performance.now();
    const cx = THREE.MathUtils.clamp((nx - 0.5) * 2, -1, 1);
    const cy = THREE.MathUtils.clamp((0.5 - ny) * 2, -1, 1);
    lookTarget.set(cx, cy);
    if (!hoveredCell) {
      targetPos.set(cx * 0.36, THREE.MathUtils.clamp(cy * 0.22, -0.18, 0.24), 0.10);
    }
  }

  heroRoot.addEventListener('pointermove', onPointerMove, { passive: true });
  heroRoot.addEventListener('pointerleave', () => {
    pointerActive = false;
  }, { passive: true });

  hexCells.forEach((cell) => {
    const engage = () => {
      if (isOverlayMode) return;
      hoveredCell = cell;
      const p = elementToStageWorld(cell);
      targetPos.copy(p);
      lookTarget.set(THREE.MathUtils.clamp(p.x, -1, 1), THREE.MathUtils.clamp(p.y, -1, 1));
      applyState('listening');
    };
    const release = () => {
      if (hoveredCell === cell) {
        hoveredCell = null;
        if (!isOverlayMode && currentState === 'listening') {
          applyState('idle');
        }
      }
    };
    cell.addEventListener('mouseenter', engage);
    cell.addEventListener('focus', engage);
    cell.addEventListener('mouseleave', release);
    cell.addEventListener('blur', release);
    cell.addEventListener('click', () => {
      // Never block native anchor navigation; just give a quick joyful wing flutter
      applyState('flying');
      setTimeout(() => {
        if (!isOverlayMode) applyState('idle');
      }, 650);
    });
  });

  // --- State management ---
  let activeAction = actions.idle || null;

  function applyState(name) {
    if (!VALID_STATES.has(name)) return;
    currentState = name;
    const next = actions[name];
    if (next && next !== activeAction) {
      next.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play();
      if (activeAction) activeAction.crossFadeTo(next, 0.25, true);
      activeAction = next;
    }
  }

  // --- Curved Bezier Flight (Overlay mode when flying outside #beeStage) ---
  let flight = null;

  function enterOverlayMode() {
    if (isOverlayMode) return;
    isOverlayMode = true;
    glassGroup.visible = false;
    shadowPlane.visible = false;
    Object.assign(canvas.style, {
      position: 'fixed',
      inset: '0',
      width: '100vw',
      height: '100vh',
      zIndex: '60',
    });
    document.body.appendChild(canvas);
    resize();
    startLoop();
  }

  function exitOverlayMode() {
    if (!isOverlayMode) return;
    isOverlayMode = false;
    glassGroup.visible = true;
    shadowPlane.visible = true;
    Object.assign(canvas.style, {
      position: 'absolute',
      top: '0',
      left: '0',
      right: 'auto',
      bottom: 'auto',
      zIndex: '1',
    });
    stage.appendChild(canvas);
    beeContainer.scale.setScalar(1);
    currentPos.set(0, 0.06, 0);
    targetPos.set(0, 0.06, 0);
    resize();
  }

  function flyTo(elOrSelector) {
    const el = typeof elOrSelector === 'string'
      ? document.querySelector(elOrSelector)
      : elOrSelector;
    if (!el || typeof el.getBoundingClientRect !== 'function') {
      return Promise.resolve(false);
    }

    // If inside stage, just glide smoothly inside the stage canvas
    if (stage.contains(el) && !isOverlayMode) {
      const p = elementToStageWorld(el);
      targetPos.copy(p);
      applyState('flying');
      return new Promise((resolve) => {
        setTimeout(() => {
          applyState('landed');
          resolve(true);
        }, 520);
      });
    }

    // Outside stage: Bezier flight on fixed overlay canvas
    const stageRect = stage.getBoundingClientRect();
    const startPxX = isOverlayMode ? null : stageRect.left + stageRect.width / 2;
    const startPxY = isOverlayMode ? null : stageRect.top + stageRect.height / 2;

    enterOverlayMode();

    const startWorld = startPxX !== null
      ? screenPxToOverlayWorld(startPxX, startPxY)
      : currentPos.clone();

    const rect = el.getBoundingClientRect();
    const destPxX = THREE.MathUtils.clamp(rect.left + Math.min(rect.width * 0.82, rect.width - 48), 64, window.innerWidth - 64);
    const destPxY = THREE.MathUtils.clamp(rect.top + Math.min(rect.height * 0.35, 96), 72, window.innerHeight - 72);
    const endWorld = screenPxToOverlayWorld(destPxX, destPxY);

    const midWorld = startWorld.clone().lerp(endWorld, 0.5);
    midWorld.y += 0.85;
    midWorld.x += (endWorld.x >= startWorld.x ? -0.45 : 0.45);

    applyState('flying');
    return new Promise((resolve) => {
      flight = {
        p0: startWorld,
        p1: midWorld,
        p2: endWorld,
        t: 0,
        duration: 0.9,
        scaleFrom: beeContainer.scale.x,
        scaleTo: 0.56,
        onComplete: () => {
          applyState('landed');
          resolve(true);
        },
      };
    });
  }

  function dock() {
    if (!isOverlayMode) {
      hoveredCell = null;
      targetPos.set(0, 0.04, 0);
      applyState('idle');
      return Promise.resolve(true);
    }

    const stageRect = stage.getBoundingClientRect();
    const endWorld = screenPxToOverlayWorld(
      stageRect.left + stageRect.width / 2,
      stageRect.top + stageRect.height / 2
    );
    const startWorld = currentPos.clone();
    const midWorld = startWorld.clone().lerp(endWorld, 0.5);
    midWorld.y += 0.75;

    applyState('flying');
    return new Promise((resolve) => {
      flight = {
        p0: startWorld,
        p1: midWorld,
        p2: endWorld,
        t: 0,
        duration: 0.78,
        scaleFrom: beeContainer.scale.x,
        scaleTo: 1.0,
        onComplete: () => {
          exitOverlayMode();
          applyState('idle');
          resolve(true);
        },
      };
    });
  }

  controller = { setState: applyState, flyTo, dock };

  // --- Visibility & IntersectionObserver pausing ---
  let isInView = true;
  let isTabVisible = document.visibilityState !== 'hidden';
  let rafId = 0;
  let lastTime = performance.now();

  const io = new IntersectionObserver((entries) => {
    isInView = entries.some((e) => e.isIntersecting);
    if (isInView && isTabVisible) startLoop();
  }, { rootMargin: '120px' });
  io.observe(stage);

  document.addEventListener('visibilitychange', () => {
    isTabVisible = document.visibilityState !== 'hidden';
    if (isTabVisible && (isInView || isOverlayMode)) {
      lastTime = performance.now();
      startLoop();
    }
  });

  // --- Procedural animation + render loop ---
  let elapsed = 0;
  let firstFrameDone = false;

  function tick(now) {
    rafId = 0;
    if (!isTabVisible || (!isInView && !isOverlayMode)) return;

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += dt;

    if (mixer) mixer.update(dt);

    // Bezier flight update
    if (flight) {
      flight.t = Math.min(1, flight.t + dt / flight.duration);
      const u = flight.t;
      // Smoothstep easing
      const e = u * u * (3 - 2 * u);
      const inv = 1 - e;
      currentPos.set(
        inv * inv * flight.p0.x + 2 * inv * e * flight.p1.x + e * e * flight.p2.x,
        inv * inv * flight.p0.y + 2 * inv * e * flight.p1.y + e * e * flight.p2.y,
        inv * inv * flight.p0.z + 2 * inv * e * flight.p1.z + e * e * flight.p2.z
      );
      targetPos.copy(currentPos);
      const sc = THREE.MathUtils.lerp(flight.scaleFrom, flight.scaleTo, e);
      beeContainer.scale.setScalar(sc);
      if (flight.t >= 1) {
        const done = flight.onComplete;
        flight = null;
        if (done) done();
      }
    } else if (!isOverlayMode) {
      // Idle patrol between hex cells when user isn't hovering or moving pointer recently
      const pointerIdle = !pointerActive || (now - lastPointerTime > 2600);
      if (!hoveredCell && pointerIdle && currentState === 'idle') {
        patrolTimer += dt;
        if (hexCells.length > 0 && patrolTimer > 3.8) {
          patrolTimer = 0;
          patrolIndex = (patrolIndex + 1) % hexCells.length;
          const p = elementToStageWorld(hexCells[patrolIndex]);
          targetPos.set(p.x * 0.42, p.y * 0.35 + 0.05, 0.05);
          lookTarget.set(p.x * 0.5, p.y * 0.4);
        } else if (hexCells.length === 0) {
          targetPos.set(Math.sin(elapsed * 0.7) * 0.22, Math.cos(elapsed * 1.1) * 0.1 + 0.04, 0);
          lookTarget.set(Math.sin(elapsed * 0.6) * 0.35, Math.cos(elapsed * 0.8) * 0.2);
        }
      }
      // Smooth spring damping toward target
      const followRate = hoveredCell ? 6.5 : 3.2;
      currentPos.lerp(targetPos, 1 - Math.exp(-followRate * dt));
    }

    lookCurrent.lerp(lookTarget, 1 - Math.exp(-5.0 * dt));

    // Apply position + subtle hover bob
    const bobAmp = currentState === 'landed' ? 0.018 : (currentState === 'flying' ? 0.05 : 0.065);
    const bobSpeed = currentState === 'talking' ? 6.5 : (currentState === 'flying' ? 7.0 : 2.3);
    const bobY = Math.sin(elapsed * bobSpeed) * bobAmp;

    beeContainer.position.set(currentPos.x, currentPos.y + bobY, currentPos.z);

    // Subtle expressive orientation toward pointer / cell
    const bankZ = THREE.MathUtils.clamp((currentPos.x - targetPos.x) * 0.35, -0.22, 0.22);
    const yaw = -0.26 + lookCurrent.x * 0.46;
    const pitch = (currentState === 'flying' ? 0.16 : 0.04) - lookCurrent.y * 0.22;
    beeContainer.rotation.set(pitch, yaw, bankZ);

    // Procedural high-frequency wing buzz layered cleanly over clips
    const wingHz = currentState === 'flying' ? 34 : (currentState === 'landed' ? 3.5 : (currentState === 'talking' ? 24 : 16));
    const wingAmp = currentState === 'landed' ? 0.05 : (currentState === 'flying' ? 0.48 : 0.24);
    const flap = Math.sin(elapsed * wingHz) * wingAmp;
    if (nodes.WingL1) nodes.WingL1.rotation.y = 0.36 + flap;
    if (nodes.WingR1) nodes.WingR1.rotation.y = -0.36 - flap;
    if (nodes.WingL2) nodes.WingL2.rotation.y = 0.44 + flap * 0.72;
    if (nodes.WingR2) nodes.WingR2.rotation.y = -0.44 - flap * 0.72;

    // Subtle antenna bounce
    if (nodes.AntennaL && nodes.AntennaR) {
      const antSway = Math.sin(elapsed * 4.2) * 0.06;
      nodes.AntennaL.rotation.z = antSway;
      nodes.AntennaR.rotation.z = -antSway;
    }

    // Counter-rotate floating WebGL hex glass panel
    if (glassGroup.visible) {
      glassGroup.rotation.y = -lookCurrent.x * 0.18 + Math.sin(elapsed * 0.5) * 0.06;
      glassGroup.rotation.x = lookCurrent.y * 0.12 + Math.cos(elapsed * 0.4) * 0.04;
      glassGroup.position.y = 0.02 + Math.sin(elapsed * 1.1) * 0.03;
    }

    // Contact shadow breathes with altitude
    if (shadowPlane.visible) {
      shadowPlane.position.x = currentPos.x * 0.85;
      const altScale = THREE.MathUtils.clamp(1.0 - (currentPos.y + bobY) * 0.28, 0.72, 1.15);
      shadowPlane.scale.setScalar(altScale);
    }

    renderer.render(scene, camera);

    if (!firstFrameDone) {
      firstFrameDone = true;
      canvas.style.opacity = '1';
      const fallback = stage.querySelector('.rd-bee-fallback');
      if (fallback) {
        fallback.style.transition = 'opacity 320ms ease';
        fallback.style.opacity = '0';
      }
      resolveReady(true);
    }

    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (!rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  startLoop();
}

// Lazy trigger: requestIdleCallback / first interaction / 1.2s after load
function scheduleBoot() {
  let started = false;
  const trigger = () => {
    if (started) return;
    started = true;
    cleanup();
    bootBee3D();
  };

  const events = ['pointerdown', 'pointermove', 'keydown', 'touchstart'];
  const cleanup = () => {
    events.forEach((ev) => window.removeEventListener(ev, trigger));
  };
  events.forEach((ev) => window.addEventListener(ev, trigger, { once: true, passive: true }));

  const afterLoad = () => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(trigger, { timeout: 1200 });
    } else {
      setTimeout(trigger, 1200);
    }
  };

  if (document.readyState === 'complete') {
    afterLoad();
  } else {
    window.addEventListener('load', afterLoad, { once: true });
    // Safety fallback if load is slow
    setTimeout(trigger, 1800);
  }
}

scheduleBoot();
