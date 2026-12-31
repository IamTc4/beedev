import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const vendorAddons = path.join(ROOT, 'static', 'vendor', 'three', 'addons');
const runtimeLib = path.join(ROOT, 'static', 'bee3d', 'lib');
const buildDir = path.join(ROOT, 'scripts', 'redesign', 'bee-build');

fs.mkdirSync(runtimeLib, { recursive: true });
fs.mkdirSync(buildDir, { recursive: true });

// 1. BufferGeometryUtils.js
let bgu = fs.readFileSync(path.join(vendorAddons, 'BufferGeometryUtils.js'), 'utf8');
bgu = bgu.replace(/from 'three';/g, "from '../../vendor/three/three.module.min.js';");
fs.writeFileSync(path.join(runtimeLib, 'BufferGeometryUtils.js'), bgu);

// 2. RoomEnvironment.js
let re = fs.readFileSync(path.join(vendorAddons, 'RoomEnvironment.js'), 'utf8');
re = re.replace(/from 'three';/g, "from '../../vendor/three/three.module.min.js';");
fs.writeFileSync(path.join(runtimeLib, 'RoomEnvironment.js'), re);

// 3. GLTFLoader.js
let gl = fs.readFileSync(path.join(vendorAddons, 'GLTFLoader.js'), 'utf8');
gl = gl.replace(/from 'three';/g, "from '../../vendor/three/three.module.min.js';");
gl = gl.replace(/from '\.\.\/utils\/BufferGeometryUtils\.js';/g, "from './BufferGeometryUtils.js';");
fs.writeFileSync(path.join(runtimeLib, 'GLTFLoader.js'), gl);

// 4. GLTFExporter.js (for build tool only)
let ge = fs.readFileSync(path.join(vendorAddons, 'GLTFExporter.js'), 'utf8');
ge = ge.replace(/from 'three';/g, "from '/static/vendor/three/three.module.min.js';");
ge = ge.replace(/import \{ decompress \} from '\.\/\.\.\/utils\/TextureUtils\.js';/g, 'const decompress = (t) => t;');
fs.writeFileSync(path.join(buildDir, 'GLTFExporter.js'), ge);

console.log('Prepared Three.js addon shims in static/bee3d/lib/ and scripts/redesign/bee-build/.');
