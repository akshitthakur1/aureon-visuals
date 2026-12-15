import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { type PortfolioProject } from '../../data/projects';
import { renderProjectArtworkCanvas } from '../../lib/posterArtwork';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SelectedWorkGlobeProps {
  projects: PortfolioProject[];
  onSelectProject: (project: PortfolioProject) => void;
}

interface CardMeshMeta {
  project: PortfolioProject;
  baseTheta: number;
  basePhi: number;
  mesh: THREE.Mesh;
}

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
 * Interactive Three.js 3D orbiting showcase stage directly inspired by Studio Finity's
 * Selected Work sphere. Preserves 9:16 and 16:9 proportions, supports drag-to-spin,
 * hover highlighting, and click-to-open Theater Viewer.
 */
export function SelectedWorkGlobe({ projects, onSelectProject }: SelectedWorkGlobeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredProject, setHoveredProject] = useState<PortfolioProject | null>(null);
  const [webglReady] = useState(checkWebGLSupport);
  const reducedMotion = useReducedMotion();

  const onSelectRef = useRef(onSelectProject);

  useEffect(() => {
    onSelectRef.current = onSelectProject;
  }, [onSelectProject]);

  useEffect(() => {
    if (!webglReady) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      100,
    );
    camera.position.z = window.innerWidth < 768 ? 10.5 : 8.4;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    const textures: THREE.CanvasTexture[] = [];
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const cards: CardMeshMeta[] = [];

    // Rounded-rectangle alpha mask so every card has refined editorial corners
    const alphaCanvas = document.createElement('canvas');
    alphaCanvas.width = 256;
    alphaCanvas.height = 256;
    const actx = alphaCanvas.getContext('2d');
    if (actx) {
      actx.fillStyle = '#000';
      actx.fillRect(0, 0, 256, 256);
      actx.fillStyle = '#fff';
      const r = 18;
      actx.beginPath();
      actx.moveTo(r, 0);
      actx.lineTo(256 - r, 0);
      actx.quadraticCurveTo(256, 0, 256, r);
      actx.lineTo(256, 256 - r);
      actx.quadraticCurveTo(256, 256, 256 - r, 256);
      actx.lineTo(r, 256);
      actx.quadraticCurveTo(0, 256, 0, 256 - r);
      actx.lineTo(0, r);
      actx.quadraticCurveTo(0, 0, r, 0);
      actx.closePath();
      actx.fill();
    }
    const alphaTex = new THREE.CanvasTexture(alphaCanvas);
    textures.push(alphaTex);

    const orbitRadius = window.innerWidth < 768 ? 2.75 : 3.45;
    const total = projects.length;

    projects.forEach((project, idx) => {
      const artCanvas = renderProjectArtworkCanvas(project, 0.7);
      const tex = new THREE.CanvasTexture(artCanvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      textures.push(tex);

      const isVertical = project.format === '9:16';
      const w = isVertical ? 1.52 : 2.52;
      const h = isVertical ? 2.7 : 1.42;

      const geo = new THREE.PlaneGeometry(w, h, 10, 10);
      // Slight gentle curvature reminiscent of Studio Finity's spherical card planes
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const curve = -(vx * vx + vy * vy) * 0.032;
        pos.setZ(i, curve);
      }
      geo.computeVertexNormals();
      geometries.push(geo);

      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        alphaMap: alphaTex,
        transparent: true,
        side: THREE.DoubleSide,
        opacity: 0.96,
      });
      materials.push(mat);

      const mesh = new THREE.Mesh(geo, mat);
      const theta = (idx / total) * Math.PI * 2;
      const phi = (idx % 2 === 0 ? 1 : -1) * 0.42 + (idx - 2.5) * 0.12;

      mesh.position.set(
        Math.sin(theta) * Math.cos(phi) * orbitRadius,
        Math.sin(phi) * orbitRadius * 0.68,
        Math.cos(theta) * Math.cos(phi) * orbitRadius,
      );
      mesh.lookAt(0, 0, 0);
      mesh.rotateY(Math.PI);

      // Subtle gold hairline border around each 3D frame
      const borderGeo = new THREE.EdgesGeometry(new THREE.PlaneGeometry(w, h));
      const borderMat = new THREE.LineBasicMaterial({
        color: 0xd4af37,
        transparent: true,
        opacity: 0.28,
      });
      const border = new THREE.LineSegments(borderGeo, borderMat);
      border.position.z = 0.01;
      mesh.add(border);
      geometries.push(borderGeo);
      materials.push(borderMat);

      orbitGroup.add(mesh);
      cards.push({ project, baseTheta: theta, basePhi: phi, mesh });
    });

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-99, -99);

    let isDragging = false;
    let movedDistance = 0;
    let lastX = 0;
    let lastY = 0;
    let rotY = 0.25;
    let rotX = 0.08;
    let velY = 0.0028;
    let velX = 0;
    let hoveredMesh: THREE.Mesh | null = null;
    let isVisible = true;
    let rafId = 0;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      movedDistance = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        movedDistance += Math.abs(dx) + Math.abs(dy);
        velY = dx * 0.0045;
        velX = dy * 0.0028;
        rotY += velY;
        rotX = Math.max(-0.55, Math.min(0.55, rotX + velX));
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (movedDistance < 8) {
        updatePointer(e.clientX, e.clientY);
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(cards.map((c) => c.mesh));
        if (hits.length > 0) {
          const hitMeta = cards.find((c) => c.mesh === hits[0].object);
          if (hitMeta) {
            onSelectRef.current(hitMeta.project);
          }
        }
      }
    };

    const onPointerLeave = () => {
      isDragging = false;
      pointerNdc.set(-99, -99);
      hoveredMesh = null;
      setHoveredProject(null);
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.position.z = window.innerWidth < 768 ? 10.5 : 8.4;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !rafId) {
          rafId = window.requestAnimationFrame(animate);
        }
      },
      { threshold: 0.02 },
    );
    observer.observe(container);

    const animate = () => {
      if (!isVisible && !reducedMotion) {
        rafId = 0;
        return;
      }

      if (!isDragging && !reducedMotion) {
        rotY += velY;
        rotX += velX;
        velY += (0.0022 - velY) * 0.03;
        velX *= 0.94;
        rotX += (0.06 - rotX) * 0.015;
      }

      orbitGroup.rotation.y = rotY;
      orbitGroup.rotation.x = rotX;

      // Subtle raycast hover feedback
      if (!isDragging) {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(cards.map((c) => c.mesh));
        const nextHit = (hits[0]?.object as THREE.Mesh | undefined) ?? null;
        if (nextHit !== hoveredMesh) {
          hoveredMesh = nextHit;
          const meta = cards.find((c) => c.mesh === hoveredMesh) ?? null;
          setHoveredProject(meta ? meta.project : null);
        }
      }

      // Depth-based brightness + hover scale
      const worldPos = new THREE.Vector3();
      cards.forEach(({ mesh }) => {
        mesh.getWorldPosition(worldPos);
        const depthFactor = THREE.MathUtils.clamp(
          (worldPos.z + orbitRadius) / (orbitRadius * 2),
          0.28,
          1,
        );
        const mat = mesh.material as THREE.MeshBasicMaterial;
        const isHovered = mesh === hoveredMesh;
        mat.opacity = isHovered ? 1 : 0.35 + depthFactor * 0.65;
        const targetScale = isHovered ? 1.09 : 1;
        mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, 1), 0.14);
      });

      renderer.render(scene, camera);

      if (!reducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointerleave', onPointerLeave);
      textures.forEach((t) => t.dispose());
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [projects, reducedMotion, webglReady]);

  if (!webglReady) return null;

  return (
    <div className="relative h-full w-full">
      <div
        ref={containerRef}
        data-cursor={hoveredProject ? 'play' : 'drag'}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D portfolio orbit. Drag to rotate or click a frame to watch."
      />

      {/* Active Hovered Frame Micro-Readout */}
      <div
        aria-live="polite"
        className={`pointer-events-none absolute bottom-16 left-1/2 -translate-x-1/2 z-20 transition-all duration-300 ${
          hoveredProject ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        {hoveredProject && (
          <div className="frosted-obsidian rounded-full px-4 py-2 flex items-center gap-3 whitespace-nowrap">
            <span className="font-meta text-[10px] text-[#D4AF37]">{hoveredProject.number}</span>
            <span className="text-xs font-medium text-[#F4F4F6]">{hoveredProject.title}</span>
            <span className="font-meta text-[10px] text-[#A1A4B0]">
              {hoveredProject.format} · {hoveredProject.duration}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
