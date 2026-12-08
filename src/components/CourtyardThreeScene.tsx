import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { CourtyardTable } from '../types/menu';

interface CourtyardThreeSceneProps {
  tables: CourtyardTable[];
  selectedTableId: string;
  onSelectTable: (id: string) => void;
  isoAngle: 'center' | 'east' | 'west';
  onUnsupported?: () => void;
}

export const CourtyardThreeScene: React.FC<CourtyardThreeSceneProps> = ({
  tables,
  selectedTableId,
  onSelectTable,
  isoAngle,
  onUnsupported,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [webglUnsupported, setWebglUnsupported] = useState(false);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);

  const selectedRef = useRef(selectedTableId);
  const angleRef = useRef(isoAngle);
  const onSelectRef = useRef(onSelectTable);
  const onUnsupportedRef = useRef(onUnsupported);

  useEffect(() => {
    selectedRef.current = selectedTableId;
    angleRef.current = isoAngle;
    onSelectRef.current = onSelectTable;
    onUnsupportedRef.current = onUnsupported;
  }, [selectedTableId, isoAngle, onSelectTable, onUnsupported]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      queueMicrotask(() => {
        setWebglUnsupported(true);
        onUnsupportedRef.current?.();
      });
      return;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    host.innerHTML = '';
    host.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#141C25');
    scene.fog = new THREE.FogExp2('#141C25', 0.025);

    const camera = new THREE.PerspectiveCamera(42, 16 / 11, 0.1, 100);
    camera.position.set(0, 12.5, 13.5);
    camera.lookAt(0, 0, 0);

    // Warm Courtyard Lighting: Moonlight + Central Brass Diya Glow + Tandoor Hearth Glow
    const hemi = new THREE.HemisphereLight('#F6EFE4', '#131B24', 0.72);
    scene.add(hemi);

    const dirLight = new THREE.DirectionalLight('#FFE4B8', 1.45);
    dirLight.position.set(-8, 15, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    dirLight.shadow.camera.near = 1;
    dirLight.shadow.camera.far = 40;
    dirLight.shadow.camera.left = -12;
    dirLight.shadow.camera.right = 12;
    dirLight.shadow.camera.top = 12;
    dirLight.shadow.camera.bottom = -12;
    scene.add(dirLight);

    const lotusLight = new THREE.PointLight('#F5A642', 3.2, 14);
    lotusLight.position.set(-2.2, 1.4, -1.2);
    scene.add(lotusLight);

    const tandoorLight = new THREE.PointLight('#E85A32', 4.4, 12);
    tandoorLight.position.set(6.2, 1.8, -2.5);
    scene.add(tandoorLight);

    // Sandstone Courtyard Floor
    const floorGeo = new THREE.BoxGeometry(19, 0.4, 14);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#202833',
      roughness: 0.85,
      metalness: 0.12,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -0.2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Courtyard Brass Inlay Zones
    const addZoneBorder = (x: number, z: number, w: number, d: number, colorHex: string) => {
      const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.04, d));
      const line = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.55 })
      );
      line.position.set(x, 0.03, z);
      scene.add(line);
    };
    addZoneBorder(-1.8, -1.6, 9.6, 6.8, '#C88A2B'); // Jharokha Courtyard
    addZoneBorder(5.2, -2.0, 4.6, 6.0, '#D9532F'); // Rasoi Tandoor
    addZoneBorder(2.2, 3.6, 10.6, 4.0, '#C88A2B'); // Royal Diwan
    addZoneBorder(-5.8, 3.6, 4.4, 4.0, '#5A9A78'); // Verandah Chaupal

    // Central Lotus Water Basin & Floating Brass Diya
    const basinOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.5, 0.35, 28),
      new THREE.MeshStandardMaterial({ color: '#8A6732', roughness: 0.45, metalness: 0.7 })
    );
    basinOuter.position.set(-2.2, 0.17, -1.2);
    basinOuter.castShadow = true;
    basinOuter.receiveShadow = true;
    scene.add(basinOuter);

    const waterMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(1.16, 1.16, 0.37, 28),
      new THREE.MeshStandardMaterial({ color: '#1E4658', roughness: 0.12, metalness: 0.55 })
    );
    waterMesh.position.set(-2.2, 0.18, -1.2);
    scene.add(waterMesh);

    const diyaFlame = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 12, 12),
      new THREE.MeshBasicMaterial({ color: '#FFD27D' })
    );
    diyaFlame.position.set(-2.2, 0.48, -1.2);
    scene.add(diyaFlame);

    // 450°C Clay Tandoor Counter Block & Glowing Ember Core
    const counterMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 1.15, 4.8),
      new THREE.MeshStandardMaterial({ color: '#4A241A', roughness: 0.65, metalness: 0.2 })
    );
    counterMesh.position.set(6.8, 0.57, -2.0);
    counterMesh.castShadow = true;
    counterMesh.receiveShadow = true;
    scene.add(counterMesh);

    const tandoorPit = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.48, 0.25, 20),
      new THREE.MeshStandardMaterial({
        color: '#2B150E',
        emissive: '#D94A22',
        emissiveIntensity: 1.5,
      })
    );
    tandoorPit.position.set(6.8, 1.16, -2.6);
    scene.add(tandoorPit);

    // Carved Jharokha Sandstone Perimeter Pillars along Back Wall
    const pillarGeo = new THREE.BoxGeometry(0.55, 2.5, 0.55);
    const pillarMat = new THREE.MeshStandardMaterial({ color: '#8A7356', roughness: 0.78 });
    [-7.8, -3.9, 0, 3.9, 7.8].forEach((px) => {
      const p = new THREE.Mesh(pillarGeo, pillarMat);
      p.position.set(px, 1.25, -6.4);
      p.castShadow = true;
      p.receiveShadow = true;
      scene.add(p);

      const lantern = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.18, 0),
        new THREE.MeshBasicMaterial({ color: '#F6C26B' })
      );
      lantern.position.set(px, 2.05, -5.95);
      scene.add(lantern);
    });

    // Interactive 3D Table Meshes
    const tableObjects: {
      id: string;
      code: string;
      status: 'available' | 'reserved';
      group: THREE.Group;
      topMat: THREE.MeshStandardMaterial;
      haloMat: THREE.MeshBasicMaterial;
      hitMesh: THREE.Mesh;
    }[] = [];

    const hitMeshes: THREE.Mesh[] = [];

    for (const t of tables) {
      // Map 0..100 coordinates -> courtyard world space x in [-7.6..7.6], z in [-5.4..5.4]
      const wx = ((t.x - 50) / 50) * 8.2;
      const wz = ((t.y - 50) / 50) * 5.6;

      const group = new THREE.Group();
      group.position.set(wx, 0, wz);

      // Pedestal / Legs
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.24, 0.65, 12),
        new THREE.MeshStandardMaterial({ color: '#4B3624', roughness: 0.7 })
      );
      leg.position.y = 0.32;
      leg.castShadow = true;
      group.add(leg);

      // Table Top
      const topGeo =
        t.shape === 'round'
          ? new THREE.CylinderGeometry(t.seats >= 6 ? 0.92 : 0.72, t.seats >= 6 ? 0.92 : 0.72, 0.14, 24)
          : new THREE.BoxGeometry(t.seats >= 6 ? 1.8 : 1.3, 0.14, 1.05);

      const topMat = new THREE.MeshStandardMaterial({
        color: t.status === 'reserved' ? '#464C54' : '#C88A2B',
        roughness: 0.35,
        metalness: 0.55,
      });

      const topMesh = new THREE.Mesh(topGeo, topMat);
      topMesh.position.y = 0.72;
      topMesh.castShadow = true;
      topMesh.receiveShadow = true;
      topMesh.userData = { tableId: t.id, tableCode: t.code, status: t.status };
      group.add(topMesh);
      hitMeshes.push(topMesh);

      // Brass Thali Centerpiece on Table
      const plate = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.2, 0.04, 16),
        new THREE.MeshStandardMaterial({ color: '#F0CF82', roughness: 0.25, metalness: 0.8 })
      );
      plate.position.y = 0.81;
      group.add(plate);

      // Selection Halo Ring on Floor
      const haloMat = new THREE.MeshBasicMaterial({
        color: '#E6633E',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
      });
      const halo = new THREE.Mesh(new THREE.RingGeometry(0.88, 1.08, 32), haloMat);
      halo.rotation.x = -Math.PI / 2;
      halo.position.y = 0.04;
      group.add(halo);

      scene.add(group);
      tableObjects.push({
        id: t.id,
        code: t.code,
        status: t.status,
        group,
        topMat,
        haloMat,
        hitMesh: topMesh,
      });
    }

    // Resize handling
    const handleResize = () => {
      const rect = host.getBoundingClientRect();
      const w = Math.max(200, rect.width);
      const h = Math.max(200, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    handleResize();
    const ro = new ResizeObserver(handleResize);
    ro.observe(host);

    // Camera Orbit + Raycast Click Selection
    let userOrbitOffset = 0;
    let pointerDown = false;
    let dragged = false;
    let lastPointerX = 0;

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();

    const updateNDC = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDown = true;
      dragged = false;
      lastPointerX = e.clientX;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointerDown) {
        const dx = e.clientX - lastPointerX;
        if (Math.abs(dx) > 2) dragged = true;
        userOrbitOffset = Math.max(-0.85, Math.min(0.85, userOrbitOffset - dx * 0.0055));
        lastPointerX = e.clientX;
        return;
      }

      updateNDC(e);
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0 && hits[0].object.userData.status !== 'reserved') {
        renderer.domElement.style.cursor = 'pointer';
        setHoveredCode(hits[0].object.userData.tableCode as string);
      } else {
        renderer.domElement.style.cursor = 'grab';
        setHoveredCode(null);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const wasDragged = dragged;
      pointerDown = false;
      if (wasDragged) return;

      updateNDC(e);
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const { tableId, status } = hits[0].object.userData;
        if (status !== 'reserved') {
          onSelectRef.current(tableId as string);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(host);

    let rafId = 0;
    let time = 0;
    let currentCamAngle = -0.18;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible) return;

      time += 0.025;

      const presetAngle =
        angleRef.current === 'west' ? 0.34 : angleRef.current === 'east' ? -0.52 : -0.15;
      const targetAngle = presetAngle + userOrbitOffset;
      currentCamAngle += (targetAngle - currentCamAngle) * (reduceMotion ? 1 : 0.08);

      const radius = 16.5;
      camera.position.x = Math.sin(currentCamAngle) * radius;
      camera.position.z = Math.cos(currentCamAngle) * radius;
      camera.position.y = 11.2;
      camera.lookAt(0, 0.3, -0.3);

      if (!reduceMotion) {
        lotusLight.intensity = 3.0 + Math.sin(time * 2.1) * 0.45;
        tandoorLight.intensity = 4.2 + Math.cos(time * 2.8) * 0.55;
        diyaFlame.scale.setScalar(1 + Math.sin(time * 3) * 0.08);
      }

      for (const obj of tableObjects) {
        const isSel = obj.id === selectedRef.current;
        if (obj.status === 'reserved') {
          obj.topMat.color.set('#464C54');
          obj.topMat.emissive.set('#000000');
          obj.haloMat.opacity = 0;
        } else if (isSel) {
          obj.topMat.color.set('#D9532F');
          obj.topMat.emissive.set('#6E1F0B');
          obj.haloMat.opacity = 0.85;
          obj.group.position.y = reduceMotion ? 0.14 : 0.14 + Math.sin(time * 2.5) * 0.04;
        } else {
          obj.topMat.color.set('#C88A2B');
          obj.topMat.emissive.set('#000000');
          obj.haloMat.opacity = 0;
          obj.group.position.y = 0;
        }
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.dispose();
    };
  }, [tables]);

  if (webglUnsupported) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3 select-none">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-brass/30 bg-rosewood sm:aspect-[16/11]">
        <div ref={hostRef} className="h-full w-full" />
        <div className="pointer-events-none absolute left-3 top-3 rounded-full border border-brass/35 bg-indigo/85 px-3 py-1 font-mono text-[10px] text-brass backdrop-blur-xs">
          Drag to Orbit · Click Table to Select
        </div>
        {hoveredCode && (
          <div className="pointer-events-none absolute right-3 top-3 rounded-full bg-terracotta px-3 py-1 font-mono text-[10px] font-bold text-khadi shadow">
            Table {hoveredCode}
          </div>
        )}
      </div>

      {/* Unobstructed Quick Table Selector Strip cleanly below the 3D stage */}
      <div className="flex flex-wrap justify-center gap-1.5 rounded-2xl border border-brass/25 bg-rosewood/90 p-2">
        {tables.map((t) => {
          const isSel = t.id === selectedTableId;
          const isRes = t.status === 'reserved';
          return (
            <button
              key={t.id}
              type="button"
              disabled={isRes}
              onClick={() => onSelectTable(t.id)}
              aria-label={`Table ${t.code}, ${t.zone}, seats ${t.seats}, ${t.status}`}
              className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-semibold transition ${
                isRes
                  ? 'cursor-not-allowed bg-indigo/60 text-ivory-muted/40'
                  : isSel
                    ? 'bg-terracotta text-khadi shadow'
                    : 'bg-indigo text-brass hover:bg-brass hover:text-indigo'
              }`}
            >
              {t.code} ({t.seats}p)
            </button>
          );
        })}
      </div>
    </div>
  );
};
