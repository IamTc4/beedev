import * as THREE from '/static/vendor/three/three.module.min.js';

/**
 * Create a crisp vertical stripe texture for the bee's abdomen/thorax.
 * Matches docs/frames/tripo/f01.png & docs/frames/hover/f03.png:
 * deep ink-teal (#0B1F28) alternating with bright luminous teal (#20C4BC).
 */
function createBodyStripeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // v=0 is bottom (stinger tip), v=1 is top (collar).
  // In canvas, y=0 is top (v=1), y=256 is bottom (v=0).
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  // Top collar (ink-teal)
  grad.addColorStop(0.00, '#091D26');
  grad.addColorStop(0.14, '#081820');
  grad.addColorStop(0.17, '#040D12'); // crisp seam
  // Upper wide luminous teal stripe
  grad.addColorStop(0.19, '#0F8E8A');
  grad.addColorStop(0.28, '#1BB8B2');
  grad.addColorStop(0.39, '#129A95');
  grad.addColorStop(0.41, '#040D12'); // seam
  // Middle ink-teal band
  grad.addColorStop(0.43, '#081A22');
  grad.addColorStop(0.56, '#07151C');
  grad.addColorStop(0.58, '#040D12'); // seam
  // Lower luminous teal stripe
  grad.addColorStop(0.60, '#0E8581');
  grad.addColorStop(0.68, '#17ABA5');
  grad.addColorStop(0.75, '#0D7875');
  grad.addColorStop(0.77, '#040D12'); // seam
  // Bottom tip (deep ink-teal)
  grad.addColorStop(0.79, '#07171F');
  grad.addColorStop(1.00, '#051017');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Create a glossy, expressive toy-bee eye texture:
 * bright luminous teal-aqua iris, crisp white sclera edge, deep ink pupil, bright specular catchlight.
 */
function createEyeTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  // Base bright aqua-white sclera
  const bg = ctx.createRadialGradient(cx, cy, 5, cx, cy, size * 0.52);
  bg.addColorStop(0.0, '#22C7C0');
  bg.addColorStop(0.55, '#149E99');
  bg.addColorStop(0.84, '#BCECE9');
  bg.addColorStop(1.0, '#E2F8F6');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Outer iris soft ring
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.37, 0, Math.PI * 2);
  const iris = ctx.createRadialGradient(cx, cy - 5, 4, cx, cy, size * 0.37);
  iris.addColorStop(0.0, '#20CBC4');
  iris.addColorStop(0.65, '#0F827E');
  iris.addColorStop(1.0, '#084745');
  ctx.fillStyle = iris;
  ctx.fill();

  // Deep glossy ink pupil
  ctx.beginPath();
  ctx.arc(cx, cy + 1, size * 0.24, 0, Math.PI * 2);
  ctx.fillStyle = '#060D15';
  ctx.fill();

  // Primary bright white catchlight
  ctx.beginPath();
  ctx.ellipse(cx - 11, cy - 13, 8.5, 6.5, -0.4, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  // Secondary subtle bottom-right bounce dot
  ctx.beginPath();
  ctx.arc(cx + 11, cy + 12, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(200, 255, 252, 0.72)';
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Create a subtle dappled translucent wing texture matching docs/frames/hover/f01.png.
 */
function createWingTexture() {
  const w = 128;
  const h = 64;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0.0, '#0B6664');
  g.addColorStop(0.45, '#139D98');
  g.addColorStop(0.85, '#1FC2BA');
  g.addColorStop(1.0, '#30D8D0');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Subtle organic teal spots like hover/f01.png
  ctx.fillStyle = 'rgba(8, 84, 82, 0.26)';
  for (const [x, y, rx, ry] of [
    [55, 37, 19, 8],
    [87, 24, 8, 7],
    [102, 34, 5, 5],
    [76, 41, 7, 5],
    [111, 23, 4, 3.5],
  ]) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, -0.15, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Build a teardrop wing geometry whose root sits cleanly at local (0, 0, 0)
 * and extends along +X (mirror for left wing via scale.x = -1 or mirrored shape).
 */
function createWingGeometry(length, width, thickness, mirror = false) {
  const s = mirror ? -1 : 1;
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(
    s * length * 0.25, width * 0.56,
    s * length * 0.78, width * 0.68,
    s * length, width * 0.14
  );
  shape.bezierCurveTo(
    s * length * 1.04, -width * 0.22,
    s * length * 0.68, -width * 0.52,
    s * length * 0.24, -width * 0.34
  );
  shape.bezierCurveTo(
    s * length * 0.08, -width * 0.24,
    s * length * 0.02, -width * 0.08,
    0, 0
  );

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: thickness * 0.75,
    bevelSize: thickness * 0.7,
    bevelSegments: 2,
    curveSegments: 10,
  });
  // Center thickness around z = 0
  geo.translate(0, 0, -thickness / 2);

  // Normalize UVs to [0, 1] along wing length & width
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const u = Math.min(1, Math.max(0, Math.abs(pos.getX(i)) / length));
    const v = Math.min(1, Math.max(0, (pos.getY(i) + width * 0.55) / (width * 1.2)));
    uv.setXY(i, u, v);
  }
  uv.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Build the complete named-node 3D Bee hierarchy + keyframe AnimationClips.
 * Required named nodes:
 * Bee, Body, Head, EyeL, EyeR, AntennaL, AntennaR, WingL1, WingL2, WingR1, WingR2, Legs
 */
export function createBeeModel() {
  const bee = new THREE.Group();
  bee.name = 'Bee';

  // --- Shared glossy vinyl materials ---
  const bodyTex = createBodyStripeTexture();
  const eyeTex = createEyeTexture();
  const wingTex = createWingTexture();

  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: bodyTex,
    roughness: 0.24,
    metalness: 0.06,
    clearcoat: 0.78,
    clearcoatRoughness: 0.16,
  });

  const darkTealMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#0C2833'),
    roughness: 0.22,
    metalness: 0.08,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
  });

  const antennaTipMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#11414D'),
    roughness: 0.18,
    metalness: 0.1,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
  });

  const eyeMat = new THREE.MeshPhysicalMaterial({
    map: eyeTex,
    roughness: 0.08,
    metalness: 0.02,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });

  const wingUpperMat = new THREE.MeshPhysicalMaterial({
    map: wingTex,
    color: new THREE.Color('#B8F6F2'),
    emissive: new THREE.Color('#094240'),
    emissiveIntensity: 0.26,
    roughness: 0.22,
    metalness: 0.04,
    clearcoat: 0.55,
    clearcoatRoughness: 0.16,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide,
  });

  const wingLowerMat = new THREE.MeshPhysicalMaterial({
    map: wingTex,
    color: new THREE.Color('#80DDD8'),
    emissive: new THREE.Color('#073533'),
    emissiveIntensity: 0.22,
    roughness: 0.24,
    metalness: 0.04,
    clearcoat: 0.5,
    clearcoatRoughness: 0.18,
    transparent: true,
    opacity: 0.82,
    side: THREE.DoubleSide,
  });

  // --- BODY (plump upright pear-oval abdomen + thorax) ---
  const body = new THREE.Group();
  body.name = 'Body';
  bee.add(body);

  const profile = [
    new THREE.Vector2(0.001, -0.78),
    new THREE.Vector2(0.09, -0.74),
    new THREE.Vector2(0.24, -0.66),
    new THREE.Vector2(0.40, -0.54),
    new THREE.Vector2(0.51, -0.38),
    new THREE.Vector2(0.55, -0.20),
    new THREE.Vector2(0.53, -0.02),
    new THREE.Vector2(0.46, 0.12),
    new THREE.Vector2(0.37, 0.22),
    new THREE.Vector2(0.26, 0.27),
    new THREE.Vector2(0.001, 0.28),
  ];
  const bodyGeo = new THREE.LatheGeometry(profile, 24);
  bodyGeo.rotateY(Math.PI); // keep seam cleanly at the back behind the wings
  bodyGeo.scale(1.0, 1.0, 0.94);
  bodyGeo.computeVertexNormals();
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.name = 'BodyMesh';
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  body.add(bodyMesh);

  // Subtle neck collar ring
  const collarGeo = new THREE.TorusGeometry(0.33, 0.055, 10, 24);
  collarGeo.rotateX(Math.PI / 2);
  const collarMesh = new THREE.Mesh(collarGeo, darkTealMat);
  collarMesh.position.set(0, 0.21, 0.01);
  body.add(collarMesh);

  // --- HEAD ---
  const head = new THREE.Group();
  head.name = 'Head';
  head.position.set(0, 0.50, 0.07);
  body.add(head);

  const headGeo = new THREE.SphereGeometry(0.45, 22, 16);
  headGeo.scale(1.02, 0.94, 0.98);
  const headMesh = new THREE.Mesh(headGeo, darkTealMat);
  headMesh.name = 'HeadMesh';
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  head.add(headMesh);

  // --- EYES (EyeL, EyeR) ---
  function makeEye(name, side) {
    const eyeGroup = new THREE.Group();
    eyeGroup.name = name;
    eyeGroup.position.set(side * 0.255, 0.03, 0.315);
    eyeGroup.rotation.set(-0.04, side * 0.44, 0);

    // Subtle dark eyelid rim
    const rimGeo = new THREE.SphereGeometry(0.185, 16, 12);
    rimGeo.scale(0.95, 1.12, 0.52);
    const rimMesh = new THREE.Mesh(rimGeo, darkTealMat);
    rimMesh.position.z = -0.025;
    eyeGroup.add(rimMesh);

    // Front glossy eye dome (plane-projected UVs on hemisphere so iris faces +Z cleanly)
    const domeGeo = new THREE.SphereGeometry(0.176, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.62);
    domeGeo.rotateX(Math.PI / 2);
    domeGeo.scale(0.92, 1.08, 0.62);

    const pos = domeGeo.attributes.position;
    const uv = domeGeo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const u = 0.5 + (x / (0.176 * 0.92 * 2.05));
      const v = 0.5 + (y / (0.176 * 1.08 * 2.05));
      uv.setXY(i, u, v);
    }
    uv.needsUpdate = true;

    const domeMesh = new THREE.Mesh(domeGeo, eyeMat);
    domeMesh.name = `${name}Mesh`;
    eyeGroup.add(domeMesh);

    return eyeGroup;
  }

  const eyeL = makeEye('EyeL', -1);
  const eyeR = makeEye('EyeR', 1);
  head.add(eyeL, eyeR);

  // --- ANTENNAE (AntennaL, AntennaR) ---
  function makeAntenna(name, side) {
    const group = new THREE.Group();
    group.name = name;
    group.position.set(side * 0.13, 0.36, 0.06);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(side * 0.06, 0.15, 0.04),
      new THREE.Vector3(side * 0.16, 0.28, 0.07),
    ]);
    const stemGeo = new THREE.TubeGeometry(curve, 12, 0.028, 8, false);
    const stemMesh = new THREE.Mesh(stemGeo, darkTealMat);
    group.add(stemMesh);

    const tipGeo = new THREE.SphereGeometry(0.088, 16, 14);
    const tipMesh = new THREE.Mesh(tipGeo, antennaTipMat);
    tipMesh.position.set(side * 0.18, 0.31, 0.08);
    tipMesh.castShadow = true;
    group.add(tipMesh);

    return group;
  }

  const antennaL = makeAntenna('AntennaL', -1);
  const antennaR = makeAntenna('AntennaR', 1);
  head.add(antennaL, antennaR);

  // --- WINGS (pivots at wing roots!) ---
  const upperWingGeoR = createWingGeometry(0.98, 0.56, 0.032, false);
  const upperWingGeoL = createWingGeometry(0.98, 0.56, 0.032, true);
  const lowerWingGeoR = createWingGeometry(0.56, 0.36, 0.026, false);
  const lowerWingGeoL = createWingGeometry(0.56, 0.36, 0.026, true);

  const wingL1 = new THREE.Group();
  wingL1.name = 'WingL1';
  wingL1.position.set(-0.20, 0.12, -0.34);
  wingL1.rotation.set(0.14, 0.36, -0.22);
  const wingL1Mesh = new THREE.Mesh(upperWingGeoL, wingUpperMat);
  wingL1.add(wingL1Mesh);

  const wingR1 = new THREE.Group();
  wingR1.name = 'WingR1';
  wingR1.position.set(0.20, 0.12, -0.34);
  wingR1.rotation.set(0.14, -0.36, 0.22);
  const wingR1Mesh = new THREE.Mesh(upperWingGeoR, wingUpperMat);
  wingR1.add(wingR1Mesh);

  const wingL2 = new THREE.Group();
  wingL2.name = 'WingL2';
  wingL2.position.set(-0.18, -0.04, -0.36);
  wingL2.rotation.set(0.18, 0.44, 0.34);
  const wingL2Mesh = new THREE.Mesh(lowerWingGeoL, wingLowerMat);
  wingL2.add(wingL2Mesh);

  const wingR2 = new THREE.Group();
  wingR2.name = 'WingR2';
  wingR2.position.set(0.18, -0.04, -0.36);
  wingR2.rotation.set(0.18, -0.44, -0.34);
  const wingR2Mesh = new THREE.Mesh(lowerWingGeoR, wingLowerMat);
  wingR2.add(wingR2Mesh);

  body.add(wingL1, wingR1, wingL2, wingR2);

  // --- LEGS (cute stubby vinyl legs + little front paws) ---
  const legs = new THREE.Group();
  legs.name = 'Legs';
  body.add(legs);

  const legGeo = new THREE.CapsuleGeometry(0.078, 0.19, 6, 12);
  const legSpecs = [
    // Front lower legs
    { pos: [-0.36, -0.58, 0.16], rot: [0.18, 0, -0.22] },
    { pos: [0.36, -0.58, 0.16], rot: [0.18, 0, 0.22] },
    // Back lower legs
    { pos: [-0.42, -0.52, -0.14], rot: [-0.18, 0, -0.28] },
    { pos: [0.42, -0.52, -0.14], rot: [-0.18, 0, 0.28] },
  ];
  legSpecs.forEach((spec, idx) => {
    const m = new THREE.Mesh(legGeo, darkTealMat);
    m.name = `Leg_${idx + 1}`;
    m.position.set(...spec.pos);
    m.rotation.set(...spec.rot);
    m.castShadow = true;
    legs.add(m);
  });

  // Cute small upper side nubs/arms (like tripo/f01.png)
  const armGeo = new THREE.CapsuleGeometry(0.072, 0.13, 5, 10);
  const armL = new THREE.Mesh(armGeo, darkTealMat);
  armL.name = 'ArmL';
  armL.position.set(-0.46, -0.08, 0.18);
  armL.rotation.set(0.32, 0.15, -0.45);
  const armR = new THREE.Mesh(armGeo, darkTealMat);
  armR.name = 'ArmR';
  armR.position.set(0.46, -0.08, 0.18);
  armR.rotation.set(0.32, -0.15, 0.45);
  legs.add(armL, armR);

  // --- KEYFRAME ANIMATION CLIPS ---
  const animations = buildAnimationClips();

  return { bee, animations };
}

function quatTrack(nodeName, times, eulerArray) {
  const values = [];
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  for (const [rx, ry, rz] of eulerArray) {
    e.set(rx, ry, rz);
    q.setFromEuler(e);
    values.push(q.x, q.y, q.z, q.w);
  }
  return new THREE.QuaternionKeyframeTrack(`${nodeName}.quaternion`, times, values);
}

function buildAnimationClips() {
  const clips = [];

  // 1. idle (2.4s loop)
  clips.push(new THREE.AnimationClip('idle', 2.4, [
    new THREE.VectorKeyframeTrack('Bee.position', [0, 0.6, 1.2, 1.8, 2.4], [
      0, 0, 0,
      0, 0.08, 0,
      0, 0.01, 0,
      0, -0.06, 0,
      0, 0, 0,
    ]),
    quatTrack('WingL1', [0, 0.15, 0.3, 0.45, 0.6], [
      [0.14, 0.36, -0.22],
      [0.14, 0.62, -0.05],
      [0.14, 0.24, -0.34],
      [0.14, 0.62, -0.05],
      [0.14, 0.36, -0.22],
    ]),
    quatTrack('WingR1', [0, 0.15, 0.3, 0.45, 0.6], [
      [0.14, -0.36, 0.22],
      [0.14, -0.62, 0.05],
      [0.14, -0.24, 0.34],
      [0.14, -0.62, 0.05],
      [0.14, -0.36, 0.22],
    ]),
    quatTrack('Head', [0, 1.2, 2.4], [
      [0.02, -0.05, 0.02],
      [-0.03, 0.05, -0.02],
      [0.02, -0.05, 0.02],
    ]),
  ]));

  // 2. listening (1.6s loop)
  clips.push(new THREE.AnimationClip('listening', 1.6, [
    quatTrack('Head', [0, 0.8, 1.6], [
      [-0.05, 0.04, 0.14],
      [-0.08, 0.08, 0.18],
      [-0.05, 0.04, 0.14],
    ]),
    quatTrack('AntennaL', [0, 0.8, 1.6], [
      [0.18, 0, 0.05],
      [0.24, 0, 0.09],
      [0.18, 0, 0.05],
    ]),
    quatTrack('AntennaR', [0, 0.8, 1.6], [
      [0.18, 0, -0.05],
      [0.24, 0, -0.09],
      [0.18, 0, -0.05],
    ]),
  ]));

  // 3. thinking (2.0s loop)
  clips.push(new THREE.AnimationClip('thinking', 2.0, [
    quatTrack('Head', [0, 1.0, 2.0], [
      [0.06, -0.14, -0.14],
      [0.12, 0.10, -0.10],
      [0.06, -0.14, -0.14],
    ]),
    new THREE.VectorKeyframeTrack('Bee.position', [0, 1.0, 2.0], [
      0, 0.03, 0,
      0, 0.11, 0,
      0, 0.03, 0,
    ]),
  ]));

  // 4. talking (0.9s loop)
  clips.push(new THREE.AnimationClip('talking', 0.9, [
    quatTrack('Head', [0, 0.22, 0.45, 0.68, 0.9], [
      [0.0, 0.0, 0.0],
      [-0.10, 0.06, 0.05],
      [0.06, -0.06, -0.04],
      [-0.08, 0.04, 0.04],
      [0.0, 0.0, 0.0],
    ]),
    new THREE.VectorKeyframeTrack('Bee.position', [0, 0.22, 0.45, 0.68, 0.9], [
      0, 0, 0,
      0, 0.06, 0,
      0, -0.02, 0,
      0, 0.05, 0,
      0, 0, 0,
    ]),
  ]));

  // 5. flying (0.4s loop)
  clips.push(new THREE.AnimationClip('flying', 0.4, [
    quatTrack('Body', [0, 0.2, 0.4], [
      [0.22, 0, 0],
      [0.26, 0, 0],
      [0.22, 0, 0],
    ]),
    quatTrack('WingL1', [0, 0.1, 0.2, 0.3, 0.4], [
      [0.14, 0.15, -0.45],
      [0.14, 0.85, 0.25],
      [0.14, 0.15, -0.45],
      [0.14, 0.85, 0.25],
      [0.14, 0.15, -0.45],
    ]),
    quatTrack('WingR1', [0, 0.1, 0.2, 0.3, 0.4], [
      [0.14, -0.15, 0.45],
      [0.14, -0.85, -0.25],
      [0.14, -0.15, 0.45],
      [0.14, -0.85, -0.25],
      [0.14, -0.15, 0.45],
    ]),
  ]));

  // 6. landed (2.0s loop)
  clips.push(new THREE.AnimationClip('landed', 2.0, [
    new THREE.VectorKeyframeTrack('Bee.position', [0, 1.0, 2.0], [
      0, -0.08, 0,
      0, -0.05, 0,
      0, -0.08, 0,
    ]),
    quatTrack('WingL1', [0, 1.0, 2.0], [
      [0.16, 0.56, -0.12],
      [0.16, 0.62, -0.10],
      [0.16, 0.56, -0.12],
    ]),
    quatTrack('WingR1', [0, 1.0, 2.0], [
      [0.16, -0.56, 0.12],
      [0.16, -0.62, 0.10],
      [0.16, -0.56, 0.12],
    ]),
  ]));

  return clips;
}
