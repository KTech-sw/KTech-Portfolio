
import * as THREE from
'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// 1. Get the 3D container
const container = document.getElementById('hero-3d');

if (!container) {
    console.error('3D container not found!');
} else {

    // 2. Create the scene
    const scene = new THREE.Scene();

    // 3. Create the camera
    const camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        100
    );

    camera.position.z = 5;

    // 4. Create the renderer
    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });

    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;

    container.appendChild(renderer.domElement);

    // 5. Create an orange 3D object
    const geometry = new THREE.TorusKnotGeometry(
        0.9,
        0.28,
        160,
        24
    );

    const material = new THREE.MeshStandardMaterial({
        color: 0xff8c24,
        metalness: 0.85,
        roughness: 0.22
    });

    const object = new THREE.Mesh(
        geometry,
        material
    );

    scene.add(object);

// ===============================
// 3D PARTICLE SYSTEM
// ===============================

const particleCount = 900;

const particleGeometry = new THREE.BufferGeometry();

const particlePositions = new Float32Array(
    particleCount * 3
);

const particleSizes = new Float32Array(
    particleCount
);

// Create random particle positions
for (let i = 0; i < particleCount; i++) {

    const i3 = i * 3;

    particlePositions[i3] =
        (Math.random() - 0.5) * 5;

    particlePositions[i3 + 1] =
        (Math.random() - 0.5) * 5;

    particlePositions[i3 + 2] =
        (Math.random() - 0.5) * 5;

    particleSizes[i] =
        Math.random() * 0.035 + 0.008;

}

particleGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(
        particlePositions,
        3
    )
);

const particleMaterial = new THREE.PointsMaterial({
    color: 0xffa33c,
    size: 0.035,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false
});

const particles = new THREE.Points(
    particleGeometry,
    particleMaterial
);

scene.add(particles);


    // 6. Add lighting
    const ambientLight = new THREE.AmbientLight(
        0xffffff,
        1.2
    );

    scene.add(ambientLight);

    const orangeLight = new THREE.PointLight(
        0xff8c24,
        35
    );

    orangeLight.position.set(2, 2, 3);
    scene.add(orangeLight);

    const whiteLight = new THREE.DirectionalLight(
        0xffffff,
        3
    );

// ===============================
// ATMOSPHERIC ORANGE GLOW
// ===============================

const glowCanvas = document.createElement('canvas');

glowCanvas.width = 256;
glowCanvas.height = 256;

const ctx = glowCanvas.getContext('2d');

const gradient = ctx.createRadialGradient(
    128, 128, 5,
    128, 128, 128
);

gradient.addColorStop(0, 'rgba(255, 140, 36, 0.65)');
gradient.addColorStop(0.3, 'rgba(255, 100, 20, 0.25)');
gradient.addColorStop(1, 'rgba(255, 100, 20, 0)');

ctx.fillStyle = gradient;
ctx.fillRect(0, 0, 256, 256);

const glowTexture = new THREE.CanvasTexture(glowCanvas);

const glowMaterial = new THREE.SpriteMaterial({
    map: glowTexture,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    opacity: 0.8
});

const glow = new THREE.Sprite(glowMaterial);

glow.scale.set(4.5, 4.5, 1);
glow.position.set(0, 0, -1.5);

scene.add(glow);


    whiteLight.position.set(-3, 4, 5);
    scene.add(whiteLight);

    // 7. Animation
    
// 7. Interactive mouse and touch movement

let targetRotationX = 0;
let targetRotationY = 0;

let currentRotationX = 0;
let currentRotationY = 0;

let targetScale = 1;
let floatingTime = 0;

// Mouse movement
container.addEventListener('pointermove', (event) => {

    const rect = container.getBoundingClientRect();

    const mouseX =
        (event.clientX - rect.left) / rect.width;

    const mouseY =
        (event.clientY - rect.top) / rect.height;

    targetRotationY = (mouseX - 0.5) * 0.8;
    targetRotationX = (mouseY - 0.5) * 0.8;

    targetScale = 1.08;

});

// Reset when pointer leaves
container.addEventListener('pointerleave', () => {

    targetRotationX = 0;
    targetRotationY = 0;
    targetScale = 1;

});

// 8. Smooth animation
function animate() {

    requestAnimationFrame(animate);

    floatingTime += 0.015;

    // Smooth rotation following
    currentRotationX +=
        (targetRotationX - currentRotationX) * 0.04;

    currentRotationY +=
        (targetRotationY - currentRotationY) * 0.04;

    // Automatic rotation
const autoRotationX = floatingTime * 0.2;
const autoRotationY = floatingTime * 0.35;

// Combine automatic and interactive rotation
object.rotation.x = autoRotationX + currentRotationX;
object.rotation.y = autoRotationY + currentRotationY;
    // Floating effect
    object.position.y =
        Math.sin(floatingTime) * 0.12;

    // Smooth scaling
    const currentScale = object.scale.x;

    const nextScale =
        currentScale + (targetScale - currentScale) * 0.05;

    object.scale.setScalar(nextScale);
    // Animate particle environment
particles.rotation.y += 0.0008;
particles.rotation.x += 0.0003;

// Subtle floating movement
particles.position.y =
    Math.sin(floatingTime * 0.5) * 0.08;
// Breathing glow animation
const glowPulse = 1 + Math.sin(floatingTime * 1.5) * 0.08;

glow.scale.set(
    4.5 * glowPulse,
    4.5 * glowPulse,
    1
);

glow.material.opacity =
    0.65 + Math.sin(floatingTime * 1.5) * 0.15;
    renderer.render(scene, camera);

}

animate();


    // 8. Responsive resizing
    window.addEventListener('resize', () => {
        const width = container.clientWidth;
        const height = container.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
    });

}
