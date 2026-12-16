"use client";

import React, { useEffect, useRef, useState } from 'react';

// The XTEK "X" in real-time 3D for the hero: two extruded glass/metal chevrons (same geometry as
// favicon.svg) that float, follow the pointer and split apart as you scroll down.
// three.js is imported only on the client, after the page is interactive, so it never delays the text.
// Fallback (no WebGL, reduced motion, low-end device): the flat SVG mark with a glow.

const X_PATHS = ['M28 40H84L144 128L84 216H28L88 128Z', 'M228 40H172L112 128L172 216H228L168 128Z'];

const Fallback: React.FC = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="absolute w-2/3 h-2/3 rounded-full bg-primary-light/20 blur-3xl" />
    <svg viewBox="0 0 256 256" className="relative w-1/2 max-w-[340px] drop-shadow-[0_0_40px_rgba(5,123,163,0.55)]" aria-hidden>
      <path d={X_PATHS[0]} fill="#057BA3" />
      <path d={X_PATHS[1]} fill="#A7566A" />
    </svg>
  </div>
);

const HeroX3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'3d' | 'flat'>('3d');

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const weak = (nav.deviceMemory !== undefined && nav.deviceMemory < 4) || nav.connection?.saveData || (navigator.hardwareConcurrency || 8) < 4;
    const gl = document.createElement('canvas').getContext('webgl2') || document.createElement('canvas').getContext('webgl');
    if (reduced || weak || !gl) {
      setMode('flat');
      return;
    }

    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import('three');
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
      const { SVGLoader } = await import('three/examples/jsm/loaders/SVGLoader.js');
      if (disposed) return;

      const w = () => mount.clientWidth;
      const h = () => mount.clientHeight;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(w(), h());
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      mount.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = 'width:100%;height:100%;display:block';

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

      const camera = new THREE.PerspectiveCamera(32, w() / h(), 0.1, 100);
      camera.position.set(0, 0, 9);

      // Coloured rim lights in brand colours.
      const l1 = new THREE.PointLight(0x2fb6e6, 40, 30); l1.position.set(-5, 3, 4); scene.add(l1);
      const l2 = new THREE.PointLight(0xd77a92, 40, 30); l2.position.set(5, -3, 4); scene.add(l2);
      scene.add(new THREE.AmbientLight(0xffffff, 0.25));

      // Build the two chevrons from the logo paths.
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">${X_PATHS.map((d) => `<path d="${d}"/>`).join('')}</svg>`;
      const data = new SVGLoader().parse(svg);
      const group = new THREE.Group();
      const mats = [
        new THREE.MeshPhysicalMaterial({ color: 0x057ba3, metalness: 0.35, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, iridescence: 0.4, iridescenceIOR: 1.3 }),
        new THREE.MeshPhysicalMaterial({ color: 0xa7566a, metalness: 0.35, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.05, iridescence: 0.4, iridescenceIOR: 1.3 }),
      ];
      const halves: InstanceType<typeof THREE.Mesh>[] = [];
      data.paths.forEach((path, idx) => {
        const shapes = SVGLoader.createShapes(path);
        const geo = new THREE.ExtrudeGeometry(shapes, { depth: 34, bevelEnabled: true, bevelThickness: 6, bevelSize: 4, bevelSegments: 6, curveSegments: 4 });
        geo.translate(-128, -128, -17);
        geo.scale(0.016, -0.016, 0.016);
        geo.computeVertexNormals();
        const mesh = new THREE.Mesh(geo, mats[idx]);
        group.add(mesh);
        halves.push(mesh);
      });
      scene.add(group);

      // Soft particle field.
      const pCount = 420;
      const pos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 16;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const pMat = new THREE.PointsMaterial({ color: 0x8fd3ea, size: 0.03, transparent: true, opacity: 0.55, depthWrite: false });
      const points = new THREE.Points(pGeo, pMat);
      scene.add(points);

      // Pointer + scroll.
      const target = { x: 0, y: 0 };
      const cur = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        target.x = (e.clientX / window.innerWidth) * 2 - 1;
        target.y = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener('pointermove', onPointer, { passive: true });

      const onResize = () => {
        renderer.setSize(w(), h());
        camera.aspect = w() / h();
        camera.updateProjectionMatrix();
      };
      window.addEventListener('resize', onResize);

      // Pause when off screen.
      let visible = true;
      const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0 });
      io.observe(mount);

      const clock = new THREE.Clock();
      let raf = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const t = clock.getElapsedTime();
        cur.x += (target.x - cur.x) * 0.05;
        cur.y += (target.y - cur.y) * 0.05;
        // 0 when the hero visual is in view, 1 when it has scrolled away.
        const r = mount.getBoundingClientRect();
        const sp = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height)));

        group.rotation.y = Math.sin(t * 0.35) * 0.35 + cur.x * 0.45 + sp * 1.2;
        group.rotation.x = Math.cos(t * 0.3) * 0.12 + cur.y * 0.3 - sp * 0.4;
        group.position.y = Math.sin(t * 0.8) * 0.08;
        // The two halves split apart on scroll.
        halves[0].position.set(-sp * 1.6, sp * 0.4, sp * 0.8);
        halves[1].position.set(sp * 1.6, -sp * 0.4, -sp * 0.8);
        halves[0].rotation.z = sp * 0.5;
        halves[1].rotation.z = -sp * 0.5;
        points.rotation.y = t * 0.02 + cur.x * 0.05;
        l1.position.x = -5 + Math.sin(t * 0.6) * 2;
        l2.position.y = -3 + Math.cos(t * 0.5) * 2;
        renderer.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener('pointermove', onPointer);
        window.removeEventListener('resize', onResize);
        halves.forEach((m) => m.geometry.dispose());
        mats.forEach((m) => m.dispose());
        pGeo.dispose(); pMat.dispose(); pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // Start after the page is idle so the hero text paints first.
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const id = ric ? ric(() => { start().catch(() => setMode('flat')); }, { timeout: 1500 }) : window.setTimeout(() => { start().catch(() => setMode('flat')); }, 300);

    return () => {
      disposed = true;
      if (!ric) clearTimeout(id);
      cleanup();
    };
  }, []);

  return (
    <div className="absolute inset-0">
      {mode === 'flat' ? <Fallback /> : <div ref={mountRef} className="absolute inset-0" />}
    </div>
  );
};

export default HeroX3D;
