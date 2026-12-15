import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// scene with a cream background
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf5ecd7);

// camera
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0.8, 5);

// renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// drag to rotate, scroll to zoom
const controls = new OrbitControls(camera, renderer.domElement);

// lights
scene.add(new THREE.HemisphereLight(0xffffff, 0xd8c8b0, 2));
const light = new THREE.DirectionalLight(0xffffff, 2.5);
light.position.set(3, 5, 4);
scene.add(light);

// load the scanned dancer (the colors are saved inside the file)
const modelUrl = new URL('./dancer.glb', import.meta.url).href;
new GLTFLoader().load(
  modelUrl,
  (gltf) => scene.add(gltf.scene),
  undefined,
  (error) => console.error('Model did not load:', error)
);

// draw every frame
renderer.setAnimationLoop(() => {
  controls.update();
  renderer.render(scene, camera);
});

// keep it full screen when the window changes size
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});