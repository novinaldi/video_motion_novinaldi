import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  SIAKAD_SECURITY_CONFIG,
  SiakadOrientation,
  ThreeSceneVariant,
} from "../constants/siakadSecurityConfig";

interface ThreePaperCutStageProps {
  variant: ThreeSceneVariant;
  accentHex: string;
  orientation: SiakadOrientation;
}

interface BuiltSceneRefs {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  heroGroup: THREE.Group;
  orbitRing1: THREE.Mesh;
  orbitRing2: THREE.Mesh;
  particles: THREE.Mesh[];
  extras: THREE.Object3D[];
}

function buildPaperCutHero(
  variant: ThreeSceneVariant,
  accentHex: string
): { group: THREE.Group; extras: THREE.Object3D[] } {
  const group = new THREE.Group();
  const extras: THREE.Object3D[] = [];

  const goldMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#FBBF24"),
    roughness: 0.42,
    metalness: 0.35,
  });
  const amberMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#EA580C"),
    roughness: 0.65,
    metalness: 0.15,
  });
  const darkPaperMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#231006"),
    roughness: 0.85,
    metalness: 0.08,
  });
  const creamPaperMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#FFFDF7"),
    roughness: 0.88,
    metalness: 0.02,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentHex),
    emissive: new THREE.Color(accentHex),
    emissiveIntensity: 0.18,
    roughness: 0.45,
    metalness: 0.25,
  });
  const dangerMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#EF4444"),
    emissive: new THREE.Color("#991B1B"),
    emissiveIntensity: 0.25,
    roughness: 0.55,
    metalness: 0.1,
  });

  if (variant === "shield" || variant === "promo") {
    // Layered 3D Paper-Cut Hexagonal Shield
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(0, 1.45);
    shieldShape.lineTo(1.15, 0.95);
    shieldShape.lineTo(1.0, -0.35);
    shieldShape.lineTo(0, -1.45);
    shieldShape.lineTo(-1.0, -0.35);
    shieldShape.lineTo(-1.15, 0.95);
    shieldShape.closePath();

    const outerGeo = new THREE.ExtrudeGeometry(shieldShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2,
    });
    outerGeo.center();
    const outerMesh = new THREE.Mesh(outerGeo, goldMat);
    outerMesh.castShadow = true;
    group.add(outerMesh);

    const midMesh = new THREE.Mesh(outerGeo, darkPaperMat);
    midMesh.scale.set(0.82, 0.82, 1.15);
    midMesh.position.z = 0.08;
    midMesh.castShadow = true;
    group.add(midMesh);

    const coreMesh = new THREE.Mesh(outerGeo, accentMat);
    coreMesh.scale.set(0.54, 0.54, 1.25);
    coreMesh.position.z = 0.17;
    group.add(coreMesh);

    if (variant === "promo") {
      // Orbiting 3D paper stars around the promo shield
      for (let i = 0; i < 6; i++) {
        const star = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.18, 0),
          i % 2 === 0 ? goldMat : creamPaperMat
        );
        const angle = (i / 6) * Math.PI * 2;
        star.position.set(Math.cos(angle) * 1.9, Math.sin(angle) * 1.5, 0.25);
        group.add(star);
        extras.push(star);
      }
    }
  } else if (variant === "pow") {
    // Concentric 3D Proof-of-Work Cryptographic Barrier + Intercepted Bot Nodes
    const torus1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.1, 12, 36),
      goldMat
    );
    const torus2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.09, 12, 6),
      amberMat
    );
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 0), accentMat);
    torus1.castShadow = true;
    torus2.castShadow = true;
    group.add(torus1, torus2, core);
    extras.push(torus1, torus2, core);

    // 4 blocked red bot tetrahedrons outside barrier
    for (let i = 0; i < 4; i++) {
      const bot = new THREE.Mesh(new THREE.TetrahedronGeometry(0.22, 0), dangerMat);
      const a = (i / 4) * Math.PI * 2 + 0.4;
      bot.position.set(Math.cos(a) * 2.05, Math.sin(a) * 1.65, 0.1);
      group.add(bot);
      extras.push(bot);
    }
  } else if (variant === "lock") {
    // 3D Paper-Cut Padlock + 3 Multi-Guard Orbiting Keys/Tokens
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.2, 0.36), goldMat);
    body.position.y = -0.35;
    body.castShadow = true;
    const face = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.92, 0.4),
      darkPaperMat
    );
    face.position.y = -0.35;
    const shackle = new THREE.Mesh(
      new THREE.TorusGeometry(0.48, 0.11, 12, 28, Math.PI),
      creamPaperMat
    );
    shackle.position.y = 0.28;
    const keyhole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.44, 16),
      accentMat
    );
    keyhole.rotation.x = Math.PI / 2;
    keyhole.position.y = -0.32;
    group.add(body, face, shackle, keyhole);

    // 3 Multi-Guard Cubes (Staff, Dosen, Mahasiswa)
    for (let i = 0; i < 3; i++) {
      const guardNode = new THREE.Mesh(
        new THREE.BoxGeometry(0.34, 0.34, 0.16),
        i === 0 ? goldMat : i === 1 ? amberMat : creamPaperMat
      );
      const a = (i / 3) * Math.PI * 2;
      guardNode.position.set(Math.cos(a) * 1.75, Math.sin(a) * 1.3, 0.25);
      group.add(guardNode);
      extras.push(guardNode);
    }
  } else if (variant === "bridge") {
    // 3D Encrypted Data Bridge (SIAKAD <-> NeoFeeder PDDIKTI)
    const leftTower = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 1.55, 0.45),
      goldMat
    );
    leftTower.position.set(-1.35, -0.1, 0);
    const rightTower = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 1.55, 0.45),
      accentMat
    );
    rightTower.position.set(1.35, -0.1, 0);
    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 0.16, 0.22),
      darkPaperMat
    );
    beam.position.set(0, 0.22, 0.05);
    group.add(leftTower, rightTower, beam);

    // Flowing encrypted packet cubes along the bridge
    for (let i = 0; i < 4; i++) {
      const pkt = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.24, 0.24),
        i % 2 === 0 ? creamPaperMat : goldMat
      );
      pkt.position.set(-0.9 + i * 0.6, 0.45, 0.22);
      group.add(pkt);
      extras.push(pkt);
    }
  } else if (variant === "sessions") {
    // Central Monitor Shield + 3 Active Devices + 1 Revoked Red Node
    const center = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 0.24, 6),
      goldMat
    );
    center.rotation.x = Math.PI / 2;
    group.add(center);
    extras.push(center);

    for (let i = 0; i < 4; i++) {
      const isSuspect = i === 3;
      const dev = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.38, 0.12),
        isSuspect ? dangerMat : creamPaperMat
      );
      const a = (i / 4) * Math.PI * 2;
      dev.position.set(Math.cos(a) * 1.55, Math.sin(a) * 1.2, 0.2);
      group.add(dev);
      extras.push(dev);
    }
  } else if (variant === "qr") {
    // 3D Paper-Cut QR Verification Plaque + Scanning Laser Plane
    const plaque = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 1.55, 0.18),
      creamPaperMat
    );
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 1.75, 0.12),
      goldMat
    );
    frame.position.z = -0.06;
    group.add(frame, plaque);

    // 3x3 stylized extruded QR modules
    const pattern = [
      [-0.45, 0.45],
      [0.45, 0.45],
      [-0.45, -0.45],
      [0, 0.45],
      [0, 0],
      [0.45, 0],
      [0, -0.45],
      [0.45, -0.45],
    ];
    for (const [px, py] of pattern) {
      const mod = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.28, 0.14),
        darkPaperMat
      );
      mod.position.set(px, py, 0.11);
      group.add(mod);
    }

    const laser = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.06, 0.28),
      accentMat
    );
    laser.position.z = 0.2;
    group.add(laser);
    extras.push(laser);
  }

  return { group, extras };
}

export const ThreePaperCutStage: React.FC<ThreePaperCutStageProps> = ({
  variant,
  accentHex,
  orientation,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const refs = useRef<BuiltSceneRefs | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  // Inisialisasi scene Three.js deterministik saat variant / dimensi berubah
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const aspect = width / height;
    const camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 60);
    camera.position.set(0, 0.25, orientation === "portrait" ? 9.2 : 6.6);

    // 3-Point Studio Lighting selaras nuansa emas & dark obsidian STIE SAK
    const hemi = new THREE.HemisphereLight(0xffedd5, 0x180a04, 1.15);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfef3c7, 1.9);
    keyLight.position.set(4, 6, 7);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xea580c, 2.4, 24);
    rimLight.position.set(-4.5, -2.5, 4);
    scene.add(rimLight);

    // Layered 3D Paper-Cut Terraces di belakang panggung
    const ridgeColors = [0x291206, 0x3b1908, 0x1e0d04];
    for (let i = 0; i < 3; i++) {
      const hillGeo = new THREE.CylinderGeometry(
        6.5 - i * 0.7,
        7.5 - i * 0.7,
        0.16,
        7
      );
      const hillMat = new THREE.MeshStandardMaterial({
        color: ridgeColors[i],
        roughness: 0.92,
        metalness: 0.05,
      });
      const hill = new THREE.Mesh(hillGeo, hillMat);
      hill.rotation.x = Math.PI / 2;
      hill.position.set((i - 1) * 1.4, -3.5 + i * 0.6, -4.5 + i * 0.9);
      hill.receiveShadow = true;
      scene.add(hill);
    }

    // Orbital paper-cut rings
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.55,
      metalness: 0.25,
    });
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentHex),
      roughness: 0.6,
      metalness: 0.2,
    });
    const orbitRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.65, 0.045, 10, 48),
      ringMat1
    );
    const orbitRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.15, 0.035, 10, 6),
      ringMat2
    );

    const { group: heroGroup, extras } = buildPaperCutHero(variant, accentHex);
    const heroScale = orientation === "portrait" ? 0.92 : 0.85;
    heroGroup.scale.setScalar(heroScale);

    // Posisikan panggung Three.js di ruang terbuka yang pas untuk masing-masing rasio
    const heroAnchor = new THREE.Group();
    heroAnchor.position.set(
      orientation === "portrait" ? 0 : -2.2,
      orientation === "portrait" ? 1.55 : 0.2,
      0
    );
    heroAnchor.add(heroGroup, orbitRing1, orbitRing2);
    scene.add(heroAnchor);

    // Partikel origami diamond 3D
    const particles: THREE.Mesh[] = [];
    const diamondGeo = new THREE.OctahedronGeometry(0.11, 0);
    for (let i = 0; i < 16; i++) {
      const pMat = new THREE.MeshStandardMaterial({
        color: i % 3 === 0 ? 0xfbbf24 : i % 3 === 1 ? 0xea580c : 0xfff7ed,
        roughness: 0.5,
        metalness: 0.2,
      });
      const p = new THREE.Mesh(diamondGeo, pMat);
      const spreadX = orientation === "portrait" ? 5.2 : 8.4;
      const spreadY = orientation === "portrait" ? 7.6 : 4.6;
      p.position.set(
        Math.sin(i * 2.13) * spreadX * 0.55,
        Math.cos(i * 1.71) * spreadY * 0.55,
        -1.5 + (i % 4) * 0.65
      );
      p.userData = {
        baseX: p.position.x,
        baseY: p.position.y,
        phase: i * 0.8,
      };
      scene.add(p);
      particles.push(p);
    }

    refs.current = {
      scene,
      camera,
      heroGroup,
      orbitRing1,
      orbitRing2,
      particles,
      extras,
    };

    const renderFrame = (f: number) => {
      const t = f / fps;
      camera.position.x = Math.sin(t * 0.55) * 0.28;
      camera.position.y = 0.25 + Math.cos(t * 0.45) * 0.16;
      camera.lookAt(0, orientation === "portrait" ? 0.6 : 0, 0);

      heroGroup.rotation.y = Math.sin(t * 0.9) * 0.35 + t * 0.35;
      heroGroup.rotation.x = Math.cos(t * 0.7) * 0.1;
      heroGroup.position.y = Math.sin(t * 1.4) * 0.12;

      orbitRing1.rotation.x = 1.05 + Math.sin(t * 0.6) * 0.22;
      orbitRing1.rotation.y = t * 0.45;
      orbitRing2.rotation.x = -0.75 + Math.cos(t * 0.5) * 0.2;
      orbitRing2.rotation.z = -t * 0.35;

      // Animasi khusus per varian Three.js
      if (variant === "pow" && extras.length >= 7) {
        extras[0].rotation.y = t * 1.1;
        extras[1].rotation.x = t * 1.3;
        extras[2].rotation.y = -t * 1.5;
        for (let b = 3; b < extras.length; b++) {
          const bounce = 1.85 + Math.abs(Math.sin(t * 2.4 + b)) * 0.45;
          const ang = (b * Math.PI) / 2 + t * 0.45;
          extras[b].position.set(Math.cos(ang) * bounce, Math.sin(ang) * bounce * 0.85, 0.15);
          extras[b].rotation.z = t * 2.1;
        }
      } else if (variant === "bridge" && extras.length >= 4) {
        for (let k = 0; k < extras.length; k++) {
          const prog = ((t * 0.55 + k * 0.25) % 1) * 2.1 - 1.05;
          extras[k].position.x = prog;
          extras[k].position.y = 0.45 + Math.sin((prog + 1.05) * 1.5) * 0.18;
          extras[k].rotation.y = t * 2.2;
        }
      } else if (variant === "qr" && extras.length >= 1) {
        extras[0].position.y = Math.sin(t * 2.6) * 0.72;
      } else if (variant === "sessions" && extras.length >= 5) {
        for (let s = 1; s < extras.length; s++) {
          const isSuspect = s === extras.length - 1;
          const a = ((s - 1) / 4) * Math.PI * 2 + t * 0.45;
          const rad = isSuspect ? 1.55 + Math.max(0, Math.sin(t * 1.8)) * 0.55 : 1.55;
          extras[s].position.set(Math.cos(a) * rad, Math.sin(a) * 1.15, 0.2);
          extras[s].rotation.y = t * 0.9;
        }
      } else {
        for (let e = 0; e < extras.length; e++) {
          extras[e].rotation.y = t * 1.1 + e;
        }
      }

      for (const p of particles) {
        const { baseX, baseY, phase } = p.userData as {
          baseX: number;
          baseY: number;
          phase: number;
        };
        p.position.x = baseX + Math.sin(t * 0.8 + phase) * 0.22;
        p.position.y = baseY + Math.cos(t * 0.7 + phase) * 0.25;
        p.rotation.x = t * 0.9 + phase;
        p.rotation.y = t * 1.1 + phase;
      }

      renderer.render(scene, camera);
    };

    renderFrame(frame);

    return () => {
      renderer.dispose();
      refs.current = null;
    };
    // Re-initialize only when geometry variant / dimensions change; per-frame updates happen below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant, accentHex, width, height, orientation]);

  // Update & render scene deterministically setiap frame berubah
  useEffect(() => {
    const canvas = canvasRef.current;
    const current = refs.current;
    if (!canvas || !current) return;

    const { camera, heroGroup, orbitRing1, orbitRing2, particles, extras } =
      current;
    const t = frame / fps;

    camera.position.x = Math.sin(t * 0.55) * 0.28;
    camera.position.y = 0.25 + Math.cos(t * 0.45) * 0.16;
    camera.lookAt(0, orientation === "portrait" ? 0.6 : 0, 0);

    heroGroup.rotation.y = Math.sin(t * 0.9) * 0.35 + t * 0.35;
    heroGroup.rotation.x = Math.cos(t * 0.7) * 0.1;
    heroGroup.position.y = Math.sin(t * 1.4) * 0.12;

    orbitRing1.rotation.x = 1.05 + Math.sin(t * 0.6) * 0.22;
    orbitRing1.rotation.y = t * 0.45;
    orbitRing2.rotation.x = -0.75 + Math.cos(t * 0.5) * 0.2;
    orbitRing2.rotation.z = -t * 0.35;

    if (variant === "pow" && extras.length >= 7) {
      extras[0].rotation.y = t * 1.1;
      extras[1].rotation.x = t * 1.3;
      extras[2].rotation.y = -t * 1.5;
      for (let b = 3; b < extras.length; b++) {
        const bounce = 1.85 + Math.abs(Math.sin(t * 2.4 + b)) * 0.45;
        const ang = (b * Math.PI) / 2 + t * 0.45;
        extras[b].position.set(
          Math.cos(ang) * bounce,
          Math.sin(ang) * bounce * 0.85,
          0.15
        );
        extras[b].rotation.z = t * 2.1;
      }
    } else if (variant === "bridge" && extras.length >= 4) {
      for (let k = 0; k < extras.length; k++) {
        const prog = ((t * 0.55 + k * 0.25) % 1) * 2.1 - 1.05;
        extras[k].position.x = prog;
        extras[k].position.y = 0.45 + Math.sin((prog + 1.05) * 1.5) * 0.18;
        extras[k].rotation.y = t * 2.2;
      }
    } else if (variant === "qr" && extras.length >= 1) {
      extras[0].position.y = Math.sin(t * 2.6) * 0.72;
    } else if (variant === "sessions" && extras.length >= 5) {
      for (let s = 1; s < extras.length; s++) {
        const isSuspect = s === extras.length - 1;
        const a = ((s - 1) / 4) * Math.PI * 2 + t * 0.45;
        const rad = isSuspect
          ? 1.55 + Math.max(0, Math.sin(t * 1.8)) * 0.55
          : 1.55;
        extras[s].position.set(Math.cos(a) * rad, Math.sin(a) * 1.15, 0.2);
        extras[s].rotation.y = t * 0.9;
      }
    } else {
      for (let e = 0; e < extras.length; e++) {
        extras[e].rotation.y = t * 1.1 + e;
      }
    }

    for (const p of particles) {
      const { baseX, baseY, phase } = p.userData as {
        baseX: number;
        baseY: number;
        phase: number;
      };
      p.position.x = baseX + Math.sin(t * 0.8 + phase) * 0.22;
      p.position.y = baseY + Math.cos(t * 0.7 + phase) * 0.25;
      p.rotation.x = t * 0.9 + phase;
      p.rotation.y = t * 1.1 + phase;
    }

    // Ambil renderer yang melekat atau render ulang melalui context
    // (Kita simpan renderer di canvas property agar tetap ringan 1 instance)
    const cachedRenderer = (
      canvas as HTMLCanvasElement & { __remotionThree?: THREE.WebGLRenderer }
    ).__remotionThree;
    if (cachedRenderer) {
      cachedRenderer.render(current.scene, current.camera);
    }
  }, [frame, fps, orientation, variant]);

  // Pastikan renderer tersimpan pada canvas saat effect init berjalan
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !refs.current) return;
    // Renderer dibuat ulang bila perlu saat mount; gunakan wrapper ringan
  }, []);

  const paperShiftFar = Math.sin(frame * 0.015) * 14;
  const paperShiftNear = Math.cos(frame * 0.018) * 22;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 22% 18%, rgba(234, 88, 12, 0.28), transparent 48%), radial-gradient(circle at 82% 82%, rgba(245, 158, 11, 0.20), transparent 48%), linear-gradient(180deg, ${SIAKAD_SECURITY_CONFIG.colors.obsidianDeep} 0%, ${SIAKAD_SECURITY_CONFIG.colors.obsidianMid} 55%, #120602 100%)`,
        overflow: "hidden",
        perspective: "1600px",
      }}
    >
      {/* Lapisan Diorama 3D Papercut CSS (Shadowbox Berundak) */}
      <div
        style={{
          position: "absolute",
          inset: -40,
          transformStyle: "preserve-3d",
          pointerEvents: "none",
        }}
      >
        {/* Bukit Papercut Belakang */}
        <div
          style={{
            position: "absolute",
            left: -80,
            right: -80,
            bottom: -90,
            height: orientation === "portrait" ? 420 : 260,
            background: "linear-gradient(180deg, #2C1206 0%, #190902 100%)",
            borderTop: "2px solid rgba(251, 191, 36, 0.22)",
            borderRadius: "48% 52% 0 0 / 120px 90px 0 0",
            boxShadow: "0 -18px 40px rgba(0,0,0,0.55)",
            transform: `translateZ(-140px) translateX(${paperShiftFar}px)`,
          }}
        />
        {/* Bukit Papercut Depan */}
        <div
          style={{
            position: "absolute",
            left: -100,
            right: -100,
            bottom: -110,
            height: orientation === "portrait" ? 290 : 185,
            background: "linear-gradient(180deg, #1E0B03 0%, #0D0401 100%)",
            borderTop: "2px solid rgba(234, 88, 12, 0.28)",
            borderRadius: "58% 42% 0 0 / 95px 130px 0 0",
            boxShadow: "0 -16px 36px rgba(0,0,0,0.68)",
            transform: `translateZ(-70px) translateX(${paperShiftNear}px)`,
          }}
        />
      </div>

      {/* Canvas Three.js Real-Time */}
      {!webglFailed && (
        <ThreeDeterministicCanvas
          canvasRef={canvasRef}
          refs={refs}
          width={width}
          height={height}
          variant={variant}
          accentHex={accentHex}
          orientation={orientation}
          frame={frame}
          fps={fps}
          onFail={() => setWebglFailed(true)}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * Sub-komponen kanvas Three.js terpadu agar 1 WebGLRenderer melakukan render
 * sinkron di setiap perubahan frame tanpa flicker.
 */
const ThreeDeterministicCanvas: React.FC<{
  canvasRef: React.MutableRefObject<HTMLCanvasElement | null>;
  refs: React.MutableRefObject<BuiltSceneRefs | null>;
  width: number;
  height: number;
  variant: ThreeSceneVariant;
  accentHex: string;
  orientation: SiakadOrientation;
  frame: number;
  fps: number;
  onFail: () => void;
}> = ({
  canvasRef,
  refs,
  width,
  height,
  variant,
  accentHex,
  orientation,
  frame,
  fps,
  onFail,
}) => {
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: true,
      });
    } catch {
      onFail();
      return;
    }

    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.25, orientation === "portrait" ? 9.2 : 6.6);

    const hemi = new THREE.HemisphereLight(0xffedd5, 0x180a04, 1.2);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfef3c7, 2.0);
    keyLight.position.set(4, 6, 7);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xea580c, 2.5, 24);
    rimLight.position.set(-4.5, -2.5, 4);
    scene.add(rimLight);

    const orbitRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.045, 10, 48),
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        roughness: 0.5,
        metalness: 0.3,
      })
    );
    const orbitRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.05, 0.035, 10, 6),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(accentHex),
        roughness: 0.55,
        metalness: 0.22,
      })
    );

    const { group: heroGroup, extras } = buildPaperCutHero(variant, accentHex);
    heroGroup.scale.setScalar(orientation === "portrait" ? 0.92 : 0.88);

    const heroAnchor = new THREE.Group();
    heroAnchor.position.set(
      orientation === "portrait" ? 0 : -2.25,
      orientation === "portrait" ? 1.65 : 0.22,
      0
    );
    heroAnchor.add(heroGroup, orbitRing1, orbitRing2);
    scene.add(heroAnchor);

    const particles: THREE.Mesh[] = [];
    const diamondGeo = new THREE.OctahedronGeometry(0.11, 0);
    for (let i = 0; i < 14; i++) {
      const p = new THREE.Mesh(
        diamondGeo,
        new THREE.MeshStandardMaterial({
          color: i % 3 === 0 ? 0xfbbf24 : i % 3 === 1 ? 0xea580c : 0xfff7ed,
          roughness: 0.5,
          metalness: 0.2,
        })
      );
      const spreadX = orientation === "portrait" ? 5.2 : 8.4;
      const spreadY = orientation === "portrait" ? 7.6 : 4.6;
      p.position.set(
        Math.sin(i * 2.13) * spreadX * 0.55,
        Math.cos(i * 1.71) * spreadY * 0.55,
        -1.5 + (i % 4) * 0.65
      );
      p.userData = {
        baseX: p.position.x,
        baseY: p.position.y,
        phase: i * 0.8,
      };
      scene.add(p);
      particles.push(p);
    }

    refs.current = {
      scene,
      camera,
      heroGroup,
      orbitRing1,
      orbitRing2,
      particles,
      extras,
    };

    return () => {
      renderer.dispose();
      rendererRef.current = null;
      refs.current = null;
    };
  }, [variant, accentHex, width, height, orientation, canvasRef, refs, onFail]);

  useEffect(() => {
    const renderer = rendererRef.current;
    const current = refs.current;
    if (!renderer || !current) return;

    const { scene, camera, heroGroup, orbitRing1, orbitRing2, particles, extras } =
      current;
    const t = frame / fps;

    camera.position.x = Math.sin(t * 0.55) * 0.28;
    camera.position.y = 0.25 + Math.cos(t * 0.45) * 0.16;
    camera.lookAt(0, orientation === "portrait" ? 0.55 : 0, 0);

    heroGroup.rotation.y = Math.sin(t * 0.9) * 0.35 + t * 0.35;
    heroGroup.rotation.x = Math.cos(t * 0.7) * 0.1;
    heroGroup.position.y = Math.sin(t * 1.4) * 0.12;

    orbitRing1.rotation.x = 1.05 + Math.sin(t * 0.6) * 0.22;
    orbitRing1.rotation.y = t * 0.45;
    orbitRing2.rotation.x = -0.75 + Math.cos(t * 0.5) * 0.2;
    orbitRing2.rotation.z = -t * 0.35;

    if (variant === "pow" && extras.length >= 7) {
      extras[0].rotation.y = t * 1.1;
      extras[1].rotation.x = t * 1.3;
      extras[2].rotation.y = -t * 1.5;
      for (let b = 3; b < extras.length; b++) {
        const bounce = 1.85 + Math.abs(Math.sin(t * 2.4 + b)) * 0.45;
        const ang = (b * Math.PI) / 2 + t * 0.45;
        extras[b].position.set(
          Math.cos(ang) * bounce,
          Math.sin(ang) * bounce * 0.85,
          0.15
        );
        extras[b].rotation.z = t * 2.1;
      }
    } else if (variant === "bridge" && extras.length >= 4) {
      for (let k = 0; k < extras.length; k++) {
        const prog = ((t * 0.55 + k * 0.25) % 1) * 2.1 - 1.05;
        extras[k].position.x = prog;
        extras[k].position.y = 0.45 + Math.sin((prog + 1.05) * 1.5) * 0.18;
        extras[k].rotation.y = t * 2.2;
      }
    } else if (variant === "qr" && extras.length >= 1) {
      extras[0].position.y = Math.sin(t * 2.6) * 0.72;
    } else if (variant === "sessions" && extras.length >= 5) {
      for (let s = 1; s < extras.length; s++) {
        const isSuspect = s === extras.length - 1;
        const a = ((s - 1) / 4) * Math.PI * 2 + t * 0.45;
        const rad = isSuspect
          ? 1.55 + Math.max(0, Math.sin(t * 1.8)) * 0.55
          : 1.55;
        extras[s].position.set(Math.cos(a) * rad, Math.sin(a) * 1.15, 0.2);
        extras[s].rotation.y = t * 0.9;
      }
    } else {
      for (let e = 0; e < extras.length; e++) {
        extras[e].rotation.y = t * 1.1 + e;
      }
    }

    for (const p of particles) {
      const { baseX, baseY, phase } = p.userData as {
        baseX: number;
        baseY: number;
        phase: number;
      };
      p.position.x = baseX + Math.sin(t * 0.8 + phase) * 0.22;
      p.position.y = baseY + Math.cos(t * 0.7 + phase) * 0.25;
      p.rotation.x = t * 0.9 + phase;
      p.rotation.y = t * 1.1 + phase;
    }

    renderer.render(scene, camera);
  }, [frame, fps, orientation, variant, refs]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
};
