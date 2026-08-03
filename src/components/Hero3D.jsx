import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isMobile = window.innerWidth < 768;
    if (isMobile && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    /* ── Scene Setup ──────────────────────────────────────── */
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.5));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setClearColor(0x000000, 0); // transparent

    camera.position.z = 55;

    /* ── Configuration ────────────────────────────────────── */
    const CONFIG = {
      nodeCount: isMobile ? 40 : 80,
      connectDist: isMobile ? 14 : 18,
      nodeSize: 0.35,
      nodeColor: 0x3b9eff, // Precision Blue
      lineColorA: 0x3b9eff, // Blue traces
      lineColorB: 0xe06c20, // Copper traces
      glowColor: 0x3b9eff,
      pulseSpeed: 0.6,
      cursorStrength: 6,
      scrollDamping: 0.004,
      bounds: { x: 50, y: 30, z: 10 },
    };

    /* ── Nodes ────────────────────────────────────────────── */
    const nodePositions = [];
    const nodeVelocities = [];

    for (let i = 0; i < CONFIG.nodeCount; i++) {
      nodePositions.push(new THREE.Vector3(
        (Math.random() - 0.5) * CONFIG.bounds.x * 2,
        (Math.random() - 0.5) * CONFIG.bounds.y * 2,
        (Math.random() - 0.5) * CONFIG.bounds.z,
      ));
      nodeVelocities.push(new THREE.Vector3(
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02,
        0,
      ));
    }

    /* Node dots */
    const nodeGeometry = new THREE.BufferGeometry();
    const nodePosArray = new Float32Array(CONFIG.nodeCount * 3);
    nodePositions.forEach((p, i) => {
      nodePosArray[i * 3] = p.x;
      nodePosArray[i * 3 + 1] = p.y;
      nodePosArray[i * 3 + 2] = p.z;
    });
    nodeGeometry.setAttribute('position', new THREE.BufferAttribute(nodePosArray, 3));

    const nodeMaterial = new THREE.PointsMaterial({
      color: CONFIG.nodeColor,
      size: CONFIG.nodeSize,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    });

    const nodePoints = new THREE.Points(nodeGeometry, nodeMaterial);
    scene.add(nodePoints);

    /* ── Lines (Traces) ───────────────────────────────────── */
    const maxPairs = (CONFIG.nodeCount * (CONFIG.nodeCount - 1)) / 2;
    const maxVerts = maxPairs * 2;
    const linePosArray = new Float32Array(maxVerts * 3);
    const lineColorArray = new Float32Array(maxVerts * 3);

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePosArray, 3));
    lineGeometry.setAttribute('color', new THREE.BufferAttribute(lineColorArray, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      linewidth: 1,
    });

    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineSegments);

    const colorA = new THREE.Color(CONFIG.lineColorA);
    const colorB = new THREE.Color(CONFIG.lineColorB);

    function buildLines() {
      let idx = 0;
      for (let i = 0; i < CONFIG.nodeCount; i++) {
        for (let j = i + 1; j < CONFIG.nodeCount; j++) {
          const dist = nodePositions[i].distanceTo(nodePositions[j]);
          if (dist < CONFIG.connectDist) {
            linePosArray[idx] = nodePositions[i].x;
            linePosArray[idx + 1] = nodePositions[i].y;
            linePosArray[idx + 2] = nodePositions[i].z;
            linePosArray[idx + 3] = nodePositions[j].x;
            linePosArray[idx + 4] = nodePositions[j].y;
            linePosArray[idx + 5] = nodePositions[j].z;

            const t = dist / CONFIG.connectDist;
            const c = colorA.clone().lerp(colorB, t * t);
            const alpha = 1 - t;
            const r = c.r * alpha, g = c.g * alpha, b = c.b * alpha;
            lineColorArray[idx] = r; lineColorArray[idx + 1] = g; lineColorArray[idx + 2] = b;
            lineColorArray[idx + 3] = r; lineColorArray[idx + 4] = g; lineColorArray[idx + 5] = b;

            idx += 6;
          }
        }
      }

      lineGeometry.setDrawRange(0, idx / 3);
      lineGeometry.attributes.position.needsUpdate = true;
      lineGeometry.attributes.color.needsUpdate = true;
    }

    buildLines();

    /* ── Pulse Rings ──────────────────────────────────────── */
    const rings = [];
    const RING_COUNT = isMobile ? 2 : 4;

    for (let i = 0; i < RING_COUNT; i++) {
      const geo = new THREE.RingGeometry(0.3, 0.6, 32);
      const mat = new THREE.MeshBasicMaterial({
        color: CONFIG.glowColor,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(geo, mat);
      const nodeIdx = Math.floor(Math.random() * CONFIG.nodeCount);
      ring.userData = {
        nodeIdx,
        phase: (i / RING_COUNT) * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.3,
      };
      ring.position.copy(nodePositions[nodeIdx]);
      scene.add(ring);
      rings.push(ring);
    }

    /* ── Cursor Parallax ──────────────────────────────────── */
    const mouse = { x: 0, y: 0 };
    const targetOffset = { x: 0, y: 0 };
    const currentOffset = { x: 0, y: 0 };

    function onMouseMove(e) {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
      targetOffset.x = mouse.x * CONFIG.cursorStrength;
      targetOffset.y = mouse.y * CONFIG.cursorStrength;
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    function onTouchMove(e) {
      if (e.touches.length > 0) {
        const t = e.touches[0];
        mouse.x = (t.clientX / window.innerWidth - 0.5) * 2;
        mouse.y = -(t.clientY / window.innerHeight - 0.5) * 2;
        targetOffset.x = mouse.x * CONFIG.cursorStrength * 0.5;
        targetOffset.y = mouse.y * CONFIG.cursorStrength * 0.5;
      }
    }
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    /* ── Resize handler ────────────────────────────────────── */
    function onResize() {
      if (!canvas) return;
      camera.aspect = canvas.clientWidth / canvas.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    }
    window.addEventListener('resize', onResize);

    /* ── Animation Loop ────────────────────────────────────── */
    let animId;
    let clock = new THREE.Clock();

    function animate() {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Smooth camera parallax
      currentOffset.x += (targetOffset.x - currentOffset.x) * 0.05;
      currentOffset.y += (targetOffset.y - currentOffset.y) * 0.05;
      camera.position.x = currentOffset.x;
      camera.position.y = currentOffset.y;
      camera.lookAt(scene.position);

      // Node movement
      const posAttr = nodeGeometry.attributes.position;
      for (let i = 0; i < CONFIG.nodeCount; i++) {
        const p = nodePositions[i];
        const v = nodeVelocities[i];
        p.add(v);

        if (Math.abs(p.x) > CONFIG.bounds.x) v.x *= -1;
        if (Math.abs(p.y) > CONFIG.bounds.y) v.y *= -1;

        posAttr.setXYZ(i, p.x, p.y, p.z);
      }
      posAttr.needsUpdate = true;

      buildLines();

      // Pulse rings
      rings.forEach((ring) => {
        const { nodeIdx, speed } = ring.userData;
        ring.userData.phase += delta * speed * Math.PI * 2;
        const progress = (Math.sin(ring.userData.phase) + 1) / 2;

        const scale = 0.5 + progress * 2.5;
        ring.scale.set(scale, scale, 1);
        ring.material.opacity = (1 - progress) * 0.6;
        ring.position.copy(nodePositions[nodeIdx]);
      });

      renderer.render(scene, camera);
    }

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return <canvas id="hero-canvas" ref={canvasRef}></canvas>;
}
