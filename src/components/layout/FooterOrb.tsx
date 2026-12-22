import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { AureonLogo } from '../brand/AureonLogo';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function checkWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Interactive 3D metallic champagne-gold sculptural emblem rendered with Three.js,
 * inspired by Studio Finity's rotating chrome footer sculpture.
 * Falls back gracefully to the 2D Aureon SVG mark if WebGL is unavailable.
 */
export function FooterOrb() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallback] = useState(() => !checkWebGLSupport());
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (fallback) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.z = 5.4;

    const size = Math.max(160, container.clientWidth);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(size, size);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Sculptural Aureon 'A' / Aperture Pyramid + Tilted Orbital 35mm Ring
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.78,
      roughness: 0.24,
    });

    const platinumMat = new THREE.MeshStandardMaterial({
      color: 0xf3df9b,
      metalness: 0.85,
      roughness: 0.18,
    });

    const prismGeo = new THREE.OctahedronGeometry(1.18, 0);
    prismGeo.scale(0.95, 1.38, 0.55);
    const prism = new THREE.Mesh(prismGeo, goldMat);
    group.add(prism);

    const ringGeo = new THREE.TorusGeometry(1.52, 0.055, 20, 96);
    const ring = new THREE.Mesh(ringGeo, platinumMat);
    ring.rotation.x = Math.PI * 0.38;
    ring.rotation.y = -Math.PI * 0.18;
    group.add(ring);

    const innerRingGeo = new THREE.TorusGeometry(1.12, 0.022, 16, 80);
    const innerRing = new THREE.Mesh(innerRingGeo, goldMat);
    innerRing.rotation.x = -Math.PI * 0.28;
    innerRing.rotation.y = Math.PI * 0.32;
    group.add(innerRing);

    const keyLight = new THREE.DirectionalLight(0xf3df9b, 3.4);
    keyLight.position.set(3.5, 4.5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf4f4f6, 1.7);
    fillLight.position.set(-3.5, 1.5, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf4f4f6, 1.8);
    rimLight.position.set(-4, -2.5, 3);
    scene.add(rimLight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 0.8;
      pointer.y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 0.5;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let isVisible = true;
    let rafId = 0;

    const onResize = () => {
      if (!container) return;
      const nextSize = Math.max(160, container.clientWidth);
      renderer.setSize(nextSize, nextSize);
    };
    window.addEventListener('resize', onResize);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !rafId && !reducedMotion) {
          rafId = window.requestAnimationFrame(animate);
        }
      },
      { threshold: 0.02 },
    );
    observer.observe(container);

    const animate = (t: number) => {
      if (!isVisible && !reducedMotion) {
        rafId = 0;
        return;
      }

      const sec = t * 0.001;
      group.rotation.y = sec * 0.45 + pointer.x;
      group.rotation.x = Math.sin(sec * 0.35) * 0.16 + pointer.y;
      ring.rotation.z = sec * 0.3;

      renderer.render(scene, camera);

      if (!reducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    if (reducedMotion) {
      group.rotation.y = 0.45;
      group.rotation.x = 0.18;
      renderer.render(scene, camera);
    } else {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      prismGeo.dispose();
      ringGeo.dispose();
      innerRingGeo.dispose();
      goldMat.dispose();
      platinumMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [fallback, reducedMotion]);

  if (fallback) {
    return (
      <div className="flex h-44 w-44 sm:h-60 sm:w-60 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[#0D0E12]">
        <AureonLogo className="h-24 sm:h-32 w-auto" decorative />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-48 w-48 sm:h-64 sm:w-64 lg:h-72 lg:w-72 select-none"
    />
  );
}
