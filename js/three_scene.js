import * as THREE from 'three';

let scene, camera, renderer, particles;
let clock = new THREE.Clock();
let currentShape = 0; // 0-5
let isHandPresent = false;
let targetPos = new THREE.Vector3(0, 0, 0);

const PARTICLE_COUNT = 3000;
const geometries = [
    new THREE.IcosahedronGeometry(1.5, 3),      // 0: Initial
    new THREE.BoxGeometry(2, 2, 2),             // 1 finger
    new THREE.SphereGeometry(1.5, 32, 32),      // 2 fingers
    new THREE.TorusGeometry(1.2, 0.4, 16, 50),  // 3 fingers
    new THREE.TorusKnotGeometry(1, 0.3, 100, 16),// 4 fingers
    new THREE.OctahedronGeometry(2, 0)          // 5 fingers
];

let targetPoints = []; // Arrays of Float32Array positions
let currentPoints = new Float32Array(PARTICLE_COUNT * 3);
let randomPoints = new Float32Array(PARTICLE_COUNT * 3);

function init() {
    const canvas = document.querySelector('#three-canvas');
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Sample geometries for particles
    geometries.forEach(geo => {
        targetPoints.push(sampleGeometry(geo));
    });

    // Create random background points (Starfield)
    for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
        randomPoints[i] = (Math.random() - 0.5) * 20;
        currentPoints[i] = randomPoints[i];
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(currentPoints, 3));

    const material = new THREE.PointsMaterial({
        size: 0.04,
        color: 0x00f2ff,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    window.addEventListener('resize', onWindowResize);

    // Hide loader
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        }
    }, 1500);

    animate();
}

function sampleGeometry(geometry) {
    const positionAttribute = geometry.getAttribute('position');
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const vertexCount = positionAttribute.count;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        // Pick a random vertex and add minor noise for thickness
        const index = Math.floor(Math.random() * vertexCount);
        positions[i * 3] = positionAttribute.getX(index) + (Math.random() - 0.5) * 0.1;
        positions[i * 3 + 1] = positionAttribute.getY(index) + (Math.random() - 0.5) * 0.1;
        positions[i * 3 + 2] = positionAttribute.getZ(index) + (Math.random() - 0.5) * 0.1;
    }
    return positions;
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

window.updateThreePosition = (x, y) => {
    isHandPresent = true;
    targetPos.x = (0.5 - x) * 10;
    targetPos.y = (0.5 - y) * 5;
};

window.setHandLost = () => {
    isHandPresent = false;
};

window.updateThreeShape = (fingerCount) => {
    if (fingerCount < 0 || fingerCount > 5) return;
    currentShape = fingerCount;

    // Color changes based on shape
    const colors = [0x00f2ff, 0xff00ff, 0x00ff00, 0xffff00, 0xff8800, 0xff0000];
    particles.material.color.setHex(colors[currentShape]);
};

function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();
    const positions = particles.geometry.attributes.position.array;

    let target = isHandPresent ? targetPoints[currentShape] : randomPoints;
    let lerpSpeed = isHandPresent ? 0.08 : 0.02;

    for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
        // Move towards target
        const diff = target[i] - positions[i];
        positions[i] += diff * lerpSpeed;

        // Floating effect for starfield
        if (!isHandPresent) {
            positions[i] += Math.sin(elapsedTime + i) * 0.005;
        }
    }

    // Move entire particle cloud with hand
    if (isHandPresent) {
        particles.position.x += (targetPos.x - particles.position.x) * 0.1;
        particles.position.y += (targetPos.y - particles.position.y) * 0.1;
    } else {
        particles.position.x *= 0.95; // Return to center
        particles.position.y *= 0.95;
    }

    particles.rotation.y += 0.002;
    particles.geometry.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
}

init();
