import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

// Custom Cursor
const cursor = document.getElementById('cursor');
const cursorBlur = document.getElementById('cursor-blur');

document.addEventListener('mousemove', (e) => {
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.1,
    ease: 'power2.out'
  });
  gsap.to(cursorBlur, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.8,
    ease: 'power2.out'
  });
});

// Hover effects for cursor
const links = document.querySelectorAll('a, button, .btn');
links.forEach(link => {
  link.addEventListener('mouseenter', () => {
    gsap.to(cursor, { scale: 3, opacity: 0.5, border: 'none', background: 'rgba(0, 243, 255, 0.5)' });
  });
  link.addEventListener('mouseleave', () => {
    gsap.to(cursor, { scale: 1, opacity: 1, border: '2px solid #00f3ff', background: 'transparent' });
  });
});

// Three.js Background (Stars/Particles)
const initBackground = () => {
  const container = document.getElementById('canvas-container');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha: true });

  renderer.setSize(window.innerWidth, window.innerHeight);
  container.appendChild(renderer.domElement);

  // Particles
  const particlesGeometry = new THREE.BufferGeometry();
  const particlesCount = 2000;
  const posArray = new Float32Array(particlesCount * 3);

  for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 15; // Spread
  }

  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

  const particlesMaterial = new THREE.PointsMaterial({
    size: 0.005,
    color: 0x00f3ff,
    transparent: true,
    opacity: 0.8,
  });

  const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particlesMesh);

  camera.position.z = 2;

  // Mouse interaction
  let mouseX = 0;
  let mouseY = 0;

  document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX / window.innerWidth - 0.5;
    mouseY = event.clientY / window.innerHeight - 0.5;
  });

  // Animation Loop
  const animate = () => {
    requestAnimationFrame(animate);

    particlesMesh.rotation.y += 0.0005;
    particlesMesh.rotation.x += 0.0002;

    // Parallax
    particlesMesh.rotation.x += mouseY * 0.0008;
    particlesMesh.rotation.y += mouseX * 0.0008;

    renderer.render(scene, camera);
  };

  animate();

  // Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
};

initBackground();

// Text Animations
gsap.from('.glitch', {
  duration: 1.5,
  y: 100,
  opacity: 0,
  ease: 'power4.out',
  delay: 0.5
});

gsap.from('.subtitle', {
  duration: 1.5,
  y: 50,
  opacity: 0,
  ease: 'power4.out',
  delay: 0.8
});

gsap.from('.cta-group', {
  duration: 1.5,
  y: 50,
  opacity: 0,
  ease: 'power4.out',
  delay: 1
});

// Scroll Triggers
gsap.utils.toArray('section').forEach(section => {
  gsap.from(section.children, {
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2
  });
});

// --- NEW: Project Data & Modal Logic ---
const projectsData = [
  {
    title: "Smart-Yatra",
    desc: "A Hackathon-winning full-stack tourism platform. Features include an AI-powered chatbot for travel queries, real-time GPS tracking for safety, and IoT sensor integration for bus monitoring. Designed to solve real-world travel problems.",
    tech: ["React", "Node.js", "IoT", "AI Chatbot", "Google Maps API"]
  },
  {
    title: "Voice Form Filling",
    desc: "An automation tool designed to make digital forms accessible. Uses Python's SpeechRecognition library and PyAudio to capture voice inputs and automatically fill fields in a Tkinter-based GUI.",
    tech: ["Python", "Tkinter", "SpeechRecognition", "PyAudio"]
  },
  {
    title: "Library System",
    desc: "A comprehensive management system built with JavaFX. It handles book tracking, user management, and fine calculation, backed by a SQL database for reliable data storage.",
    tech: ["Java", "JavaFX", "MySQL", "JDBC"]
  }
];

// Modal Elements
const modalOverlay = document.getElementById('modal-overlay');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalTech = document.getElementById('modal-tech');
const closeBtn = document.getElementById('close-modal');

// Close Modal Function
const closeModal = () => {
  modalOverlay.classList.remove('active');
};

// Bind Click Events to Project Cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
  card.addEventListener('click', () => {
    // Populate Data
    const data = projectsData[index];
    modalTitle.innerText = data.title;
    modalDesc.innerText = data.desc;

    // Clear and Add Tech Tags
    modalTech.innerHTML = '';
    data.tech.forEach(tag => {
      const span = document.createElement('span');
      span.innerText = tag;
      modalTech.appendChild(span);
    });

    // Show Modal
    modalOverlay.classList.add('active');
  });
});

closeBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

// --- NEW: Contact Form Handling ---
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // UI Feedback
  const btn = contactForm.querySelector('button');
  const originalText = btn.innerText;

  btn.innerText = 'Sending...';
  btn.style.background = 'var(--neon-pink)';

  // Simulate delay
  setTimeout(() => {
    btn.innerText = 'Transmission Sent!';
    btn.style.background = 'var(--neon-cyan)';
    btn.style.color = 'black';
    contactForm.reset();

    setTimeout(() => {
      btn.innerText = originalText;
      btn.style.background = '';
      btn.style.color = '';
    }, 3000);
  }, 1500);
});

