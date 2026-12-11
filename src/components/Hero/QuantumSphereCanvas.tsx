import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function QuantumSphereCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.4;

    const group = new THREE.Group();
    scene.add(group);

    // Outer Fibonacci sphere of nodes
    const nodeCount = 190;
    const positions = new Float32Array(nodeCount * 3);
    const colors = new Float32Array(nodeCount * 3);
    const points: THREE.Vector3[] = [];

    const violet = new THREE.Color('#8B7CFF');
    const cyan = new THREE.Color('#36D6C5');
    const radius = 1.78;

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      points.push(new THREE.Vector3(x, y, z));

      const mix = violet.clone().lerp(cyan, (y + radius) / (2 * radius));
      colors[i * 3] = mix.r;
      colors[i * 3 + 1] = mix.g;
      colors[i * 3 + 2] = mix.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    group.add(particles);

    // Connect nearby nodes to form architectural mesh
    const lineCoords: number[] = [];
    const maxDist = 0.68;
    for (let i = 0; i < points.length; i++) {
      let connections = 0;
      for (let j = i + 1; j < points.length; j++) {
        if (points[i].distanceTo(points[j]) < maxDist && connections < 4) {
          lineCoords.push(
            points[i].x,
            points[i].y,
            points[i].z,
            points[j].x,
            points[j].y,
            points[j].z
          );
          connections++;
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: '#8B7CFF',
      transparent: true,
      opacity: 0.24,
    });
    const networkLines = new THREE.LineSegments(lineGeo, lineMat);
    group.add(networkLines);

    // Equatorial orbital rings
    const ringGeo = new THREE.RingGeometry(2.15, 2.165, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#36D6C5',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = Math.PI / 8;
    group.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.RingGeometry(2.42, 2.432, 96),
      new THREE.MeshBasicMaterial({
        color: '#8B7CFF',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.16,
      })
    );
    ring2.rotation.x = -Math.PI / 3.2;
    ring2.rotation.z = Math.PI / 5;
    group.add(ring2);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.6;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.6;
    };
    container.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const renderFrame = () => {
      if (!renderer) return;
      if (!prefersReducedMotion) {
        group.rotation.y += 0.0028;
        group.rotation.x += (pointerY * 0.45 - group.rotation.x) * 0.04;
        group.rotation.z += (pointerX * 0.2 - group.rotation.z) * 0.04;
        ring1.rotation.z += 0.0018;
        ring2.rotation.z -= 0.0012;
      }
      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };
    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      particleGeo.dispose();
      particleMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Digital Architecture Sphere"
      role="img"
    />
  );
}
