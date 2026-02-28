import * as THREE from 'three';

export function initParticles() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;

  const isMobile = window.innerWidth < 812;
  const COUNT = isMobile ? 50 : 110;
  const THRESHOLD = isMobile ? 3.5 : 4.5;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isMobile });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 22;

  // Particle positions and velocities
  const positions = new Float32Array(COUNT * 3);
  const velocities = [];

  for (let i = 0; i < COUNT; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 32;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    velocities.push({
      x: (Math.random() - 0.5) * 0.004,
      y: (Math.random() - 0.5) * 0.004,
    });
  }

  // Gold particles
  const pointGeo = new THREE.BufferGeometry();
  pointGeo.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3));
  const pointMat = new THREE.PointsMaterial({
    color: 0xFFD166,
    size: isMobile ? 0.05 : 0.07,
    transparent: true,
    opacity: 0.75,
    sizeAttenuation: true,
  });
  const points = new THREE.Points(pointGeo, pointMat);
  scene.add(points);

  // Coral accent particles (smaller cluster)
  const COUNT2 = Math.floor(COUNT * 0.4);
  const positions2 = new Float32Array(COUNT2 * 3);
  for (let i = 0; i < COUNT2; i++) {
    positions2[i * 3]     = (Math.random() - 0.5) * 32;
    positions2[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions2[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }
  const pointGeo2 = new THREE.BufferGeometry();
  pointGeo2.setAttribute('position', new THREE.BufferAttribute(positions2, 3));
  const pointMat2 = new THREE.PointsMaterial({
    color: 0xff7779,
    size: isMobile ? 0.035 : 0.05,
    transparent: true,
    opacity: 0.5,
    sizeAttenuation: true,
  });
  scene.add(new THREE.Points(pointGeo2, pointMat2));

  // Connecting lines
  const MAX_SEGMENTS = COUNT * COUNT;
  const linePositions = new Float32Array(MAX_SEGMENTS * 6);
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: 0xFFD166,
    transparent: true,
    opacity: 0.07,
  });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  scene.add(lines);

  let frameId;
  let time = 0;
  const pos = pointGeo.attributes.position.array;

  function animate() {
    frameId = requestAnimationFrame(animate);
    time += 0.006;

    // Drift particles
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3]     += velocities[i].x;
      pos[i * 3 + 1] += velocities[i].y;

      // Wrap at edges
      if (pos[i * 3] > 17)      pos[i * 3] = -17;
      if (pos[i * 3] < -17)     pos[i * 3] = 17;
      if (pos[i * 3 + 1] > 11)  pos[i * 3 + 1] = -11;
      if (pos[i * 3 + 1] < -11) pos[i * 3 + 1] = 11;
    }
    pointGeo.attributes.position.needsUpdate = true;

    // Update connecting lines
    let idx = 0;
    const lp = lineGeo.attributes.position.array;
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < THRESHOLD && idx < MAX_SEGMENTS * 6 - 6) {
          lp[idx++] = pos[i * 3];     lp[idx++] = pos[i * 3 + 1]; lp[idx++] = pos[i * 3 + 2];
          lp[idx++] = pos[j * 3];     lp[idx++] = pos[j * 3 + 1]; lp[idx++] = pos[j * 3 + 2];
        }
      }
    }
    for (let k = idx; k < MAX_SEGMENTS * 6; k++) lp[k] = 0;
    lineGeo.attributes.position.needsUpdate = true;
    lineGeo.setDrawRange(0, idx / 3);

    // Gentle camera bob
    camera.position.y = Math.sin(time * 0.25) * 0.6;
    camera.position.x = Math.sin(time * 0.15) * 0.3;

    renderer.render(scene, camera);
  }

  animate();

  const handleResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener('resize', handleResize);

  return () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener('resize', handleResize);
    renderer.dispose();
    pointGeo.dispose();
    lineGeo.dispose();
  };
}
