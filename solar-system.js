// 3D Solar System Simulation using Three.js

const scene = new THREE.Scene();

// Camera setup
const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(0, 50, 150);

// Renderer setup
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0x333333);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 2, 500);
pointLight.position.set(0, 0, 0);
scene.add(pointLight);

// Sun
const sunGeometry = new THREE.SphereGeometry(10, 32, 32);
const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sun);

// Planet data: name, size, distance from sun, orbit speed, color
const planetsData = [
    { name: "Mercury", size: 1, distance: 15, orbitSpeed: 0.04, color: 0xbfbfbf },
    { name: "Venus", size: 2, distance: 22, orbitSpeed: 0.015, color: 0xe6e2af },
    { name: "Earth", size: 2.2, distance: 30, orbitSpeed: 0.01, color: 0x2a52be },
    { name: "Mars", size: 1.5, distance: 38, orbitSpeed: 0.008, color: 0xb22222 },
    { name: "Jupiter", size: 5, distance: 50, orbitSpeed: 0.005, color: 0xd2b48c },
    { name: "Saturn", size: 4.5, distance: 62, orbitSpeed: 0.003, color: 0xf5deb3 },
    { name: "Uranus", size: 3.5, distance: 72, orbitSpeed: 0.002, color: 0x66cccc },
    { name: "Neptune", size: 3.5, distance: 82, orbitSpeed: 0.001, color: 0x000080 }
];

// Create planets and their orbits
const planets = [];

planetsData.forEach(data => {
    const geometry = new THREE.SphereGeometry(data.size, 32, 32);
    const material = new THREE.MeshStandardMaterial({ color: data.color });
    const planet = new THREE.Mesh(geometry, material);

    // Create an Object3D to represent the orbit path center
    const orbit = new THREE.Object3D();
    orbit.userData = { orbitSpeed: data.orbitSpeed, distance: data.distance };
    planet.position.set(data.distance, 0, 0);
    orbit.add(planet);
    scene.add(orbit);

    planets.push(orbit);
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Rotate the sun
    sun.rotation.y += 0.004;

    // Animate planets orbiting and rotating
    planets.forEach(orbit => {
        orbit.rotation.y += orbit.userData.orbitSpeed;
        orbit.children[0].rotation.y += 0.02; // planet rotation
    });

    renderer.render(scene, camera);
}

// Create control panel sliders dynamically
const speedForm = document.getElementById('speed-form');

planets.forEach((orbit, index) => {
    const planetName = planetsData[index].name;
    const label = document.createElement('label');
    label.for = `speed-${index}`;
    label.textContent = `${planetName} Speed: `;

    const input = document.createElement('input');
    input.type = 'range';
    input.min = '0';
    input.max = '0.1';
    input.step = '0.001';
    input.value = orbit.userData.orbitSpeed;
    input.id = `speed-${index}`;

    input.addEventListener('input', (event) => {
        const newSpeed = parseFloat(event.target.value);
        orbit.userData.orbitSpeed = newSpeed;
    });

    const container = document.createElement('div');
    container.style.marginBottom = '8px';
    container.appendChild(label);
    container.appendChild(input);

    speedForm.appendChild(container);
});

let isPaused = false;

const pauseResumeBtn = document.getElementById('pause-resume-btn');
pauseResumeBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    pauseResumeBtn.textContent = isPaused ? 'Resume' : 'Pause';
});

// Dark/light mode toggle
const darkLightToggleBtn = document.getElementById('dark-light-toggle-btn');
let isDarkMode = true;

darkLightToggleBtn.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    if (isDarkMode) {
        document.body.style.backgroundColor = '#000';
        controlPanel.style.backgroundColor = 'rgba(0,0,0,0.7)';
    } else {
        document.body.style.backgroundColor = '#fff';
        controlPanel.style.backgroundColor = 'rgba(255,255,255,0.7)';
    }
});

// Add background stars
function createStars() {
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 1000;
    const positions = [];

    for (let i = 0; i < starCount; i++) {
        positions.push(
            (Math.random() - 0.5) * 1000,
            (Math.random() - 0.5) * 1000,
            (Math.random() - 0.5) * 1000
        );
    }

    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

    const starMaterial = new THREE.PointsMaterial({ color: 0xffffff });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
}

createStars();

// Handle window resize
window.addEventListener('resize', () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
});

function animate() {
    requestAnimationFrame(animate);

    if (!isPaused) {
        // Rotate the sun
        sun.rotation.y += 0.004;

        // Animate planets orbiting and rotating
        planets.forEach(orbit => {
            orbit.rotation.y += orbit.userData.orbitSpeed;
            orbit.children[0].rotation.y += 0.02; // planet rotation
        });
    }

    renderer.render(scene, camera);
}

animate();
