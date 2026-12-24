import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MODUL03_CONFIG, M3PhasePalette, withAlpha } from "../constants/modul03Config";
import { M3SceneDef } from "../constants/modul03LessonsData";

interface ThreeModul03BackdropProps {
  palette: M3PhasePalette;
  shape: M3SceneDef["threeShape"];
  rackBlurPx: number;
  rackDimOpacity: number;
}

interface SceneHandles {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  hero: THREE.Group;
  ring1: THREE.Mesh;
  ring2: THREE.Mesh;
  floaters: THREE.Mesh[];
}

function buildGeometry(
  shape: M3SceneDef["threeShape"],
  primaryHex: string,
  secondaryHex: string,
): THREE.Group {
  const group = new THREE.Group();
  const primaryMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(primaryHex),
    emissive: new THREE.Color(primaryHex),
    emissiveIntensity: 0.16,
    roughness: 0.28,
    metalness: 0.35,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#E0F2FE"),
    transparent: true,
    opacity: 0.38,
    roughness: 0.12,
    metalness: 0.55,
  });
  const secondaryMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(secondaryHex),
    roughness: 0.35,
    metalness: 0.28,
  });

  if (shape === "layers") {
    // Composition stacked plates
    for (let i = 0; i < 3; i++) {
      const plate = new THREE.Mesh(
        new THREE.BoxGeometry(2.1 - i * 0.35, 0.28, 1.8 - i * 0.3),
        i === 0 ? primaryMat : i === 1 ? glassMat : secondaryMat,
      );
      plate.position.y = (i - 1) * 0.62;
      group.add(plate);
    }
  } else if (shape === "blocks" || shape === "compare") {
    const coords = [
      [-1.0, 0.65, 0],
      [1.0, 0.65, -0.3],
      [-0.65, -0.75, 0.25],
      [0.85, -0.65, -0.2],
    ];
    coords.forEach(([x, y, z], i) => {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 0.9, 0.9),
        i % 2 === 0 ? primaryMat : i === 1 ? secondaryMat : glassMat,
      );
      box.position.set(x, y, z);
      box.rotation.set(0.32 * i, 0.45 * i, 0.15 * i);
      group.add(box);
    });
  } else if (shape === "rings") {
    const t1 = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.14, 16, 48), primaryMat);
    const t2 = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.1, 14, 36), secondaryMat);
    t2.rotation.y = Math.PI / 2.5;
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 24), glassMat);
    group.add(t1, t2, core);
  } else if (shape === "shield") {
    const hex = new THREE.Shape();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const x = Math.cos(a) * 1.4;
      const y = Math.sin(a) * 1.4;
      if (i === 0) hex.moveTo(x, y);
      else hex.lineTo(x, y);
    }
    hex.closePath();
    const geo = new THREE.ExtrudeGeometry(hex, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 2,
    });
    geo.center();
    group.add(new THREE.Mesh(geo, primaryMat));
    const inner = new THREE.Mesh(geo, glassMat);
    inner.scale.set(0.62, 0.62, 1.45);
    group.add(inner);
  } else if (shape === "trophy" || shape === "rocket") {
    const crystal = new THREE.Mesh(new THREE.DodecahedronGeometry(1.12, 0), primaryMat);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.09, 12, 40), secondaryMat);
    halo.rotation.x = Math.PI / 2.2;
    group.add(crystal, halo);
  } else {
    const outer = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.0, 2.0), glassMat);
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(1.0, 0), primaryMat);
    const cap = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.08, 12, 32), secondaryMat);
    cap.rotation.x = Math.PI / 3;
    group.add(outer, inner, cap);
  }
  return group;
}

const ThreeCanvasLayer: React.FC<{
  palette: M3PhasePalette;
  shape: M3SceneDef["threeShape"];
  onFail: () => void;
}> = ({ palette, shape, onFail }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const handlesRef = useRef<SceneHandles | null>(null);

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
    renderer.setSize(960, 540, false);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 60);
    camera.position.set(0, 0.2, 8.2);

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x06131c, 1.35));
    const key = new THREE.DirectionalLight(0xffffff, 2.0);
    key.position.set(5, 6, 7);
    const rim = new THREE.PointLight(new THREE.Color(palette.threePrimary), 3.0, 26);
    rim.position.set(-4.5, -2.0, 4.5);
    scene.add(key, rim);

    const hero = buildGeometry(shape, palette.threePrimary, palette.threeSecondary);
    hero.position.set(-3.6, 0.35, -1.6);
    hero.scale.setScalar(0.8);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.6, 0.04, 10, 56),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(palette.threePrimary),
        roughness: 0.35,
        metalness: 0.45,
        transparent: true,
        opacity: 0.48,
      }),
    );
    ring1.position.copy(hero.position);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.2, 0.03, 10, 6),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(palette.threeSecondary),
        roughness: 0.4,
        metalness: 0.35,
        transparent: true,
        opacity: 0.38,
      }),
    );
    ring2.position.copy(hero.position);

    const floaters: THREE.Mesh[] = [];
    const octGeo = new THREE.OctahedronGeometry(0.15, 0);
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(
        octGeo,
        new THREE.MeshStandardMaterial({
          color: i % 2 === 0 ? palette.threePrimary : palette.threeSecondary,
          roughness: 0.35,
          metalness: 0.3,
          transparent: true,
          opacity: 0.56,
        }),
      );
      m.position.set(
        Math.sin(i * 2.17) * 6.4,
        Math.cos(i * 1.63) * 3.2,
        -2.5 + (i % 4) * 0.55,
      );
      m.userData = { bx: m.position.x, by: m.position.y, phase: i * 0.7 };
      scene.add(m);
      floaters.push(m);
    }

    scene.add(hero, ring1, ring2);
    handlesRef.current = { scene, camera, hero, ring1, ring2, floaters };

    return () => {
      renderer.dispose();
      rendererRef.current = null;
      handlesRef.current = null;
    };
  }, [palette.threePrimary, palette.threeSecondary, shape, onFail]);

  useEffect(() => {
    const renderer = rendererRef.current;
    const h = handlesRef.current;
    if (!renderer || !h) return;

    const t = frame / fps;
    h.camera.position.x = Math.sin(t * 0.34) * 0.24;
    h.camera.position.y = 0.2 + Math.cos(t * 0.3) * 0.14;
    h.camera.lookAt(0, 0, -1.2);

    h.hero.rotation.y = t * 0.36;
    h.hero.rotation.x = Math.sin(t * 0.4) * 0.2;
    h.hero.position.y = 0.35 + Math.sin(t * 0.9) * 0.14;

    h.ring1.rotation.x = 1.15 + Math.sin(t * 0.38) * 0.18;
    h.ring1.rotation.y = t * 0.22;
    h.ring2.rotation.x = -0.8 + Math.cos(t * 0.34) * 0.18;
    h.ring2.rotation.z = -t * 0.2;

    for (const p of h.floaters) {
      const { bx, by, phase } = p.userData as { bx: number; by: number; phase: number };
      p.position.x = bx + Math.sin(t * 0.45 + phase) * 0.25;
      p.position.y = by + Math.cos(t * 0.4 + phase) * 0.24;
      p.rotation.x = t * 0.5 + phase;
      p.rotation.y = t * 0.65 + phase;
    }
    renderer.render(h.scene, h.camera);
  }, [frame, fps]);

  return (
    <canvas
      ref={canvasRef}
      width={960}
      height={540}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        opacity: 0.72,
        pointerEvents: "none",
      }}
    />
  );
};

export const ThreeModul03Backdrop: React.FC<ThreeModul03BackdropProps> = ({
  palette,
  shape,
  rackBlurPx,
  rackDimOpacity,
}) => {
  const frame = useCurrentFrame();
  const [threeFailed, setThreeFailed] = useState(false);
  const handleFail = useCallback(() => setThreeFailed(true), []);

  const shiftMid = Math.sin(frame * 0.006) * 14;
  const shiftNear = Math.sin(frame * 0.006 + 0.9) * 22;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(142deg, ${palette.skyTop} 0%, ${palette.skyBottom} 100%)`,
        overflow: "hidden",
        filter: rackBlurPx > 0.15 ? `blur(${rackBlurPx.toFixed(2)}px)` : undefined,
        transform: rackBlurPx > 0.15 ? "scale(1.03)" : undefined,
      }}
    >
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          inset: -24,
          width: "calc(100% + 48px)",
          height: "calc(100% + 48px)",
          transform: `translateX(${shiftMid}px)`,
        }}
      >
        <path
          d="M1320,0 L1920,0 L1920,1080 L1220,1080 C1360,820 1250,520 1420,270 C1510,120 1410,40 1320,0 Z"
          fill={palette.paperBack}
          opacity="0.72"
        />
        <path
          d="M1480,0 L1920,0 L1920,1080 L1380,1080 C1540,830 1420,540 1590,285 C1690,130 1580,45 1480,0 Z"
          fill={palette.paperMid}
          opacity="0.76"
        />
        <path
          d="M1480,0 C1580,45 1690,130 1590,285 C1420,540 1540,830 1380,1080"
          fill="none"
          stroke={withAlpha(palette.accent, 0.24)}
          strokeWidth="3"
        />
      </svg>

      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          inset: -24,
          width: "calc(100% + 48px)",
          height: "calc(100% + 48px)",
          transform: `translateX(${shiftNear}px)`,
        }}
      >
        <path
          d="M0,925 Q290,825 570,948 Q840,1060 1120,1080 L0,1080 Z"
          fill={palette.paperFront}
          opacity="0.42"
        />
      </svg>

      <div
        style={{
          position: "absolute",
          right: 60,
          top: 80,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${withAlpha(palette.glow, 0.24)} 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -140,
          bottom: -140,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${withAlpha(palette.threeSecondary, 0.16)} 0%, transparent 72%)`,
        }}
      />

      {!threeFailed ? (
        <ThreeCanvasLayer palette={palette} shape={shape} onFail={handleFail} />
      ) : (
        <div
          style={{
            position: "absolute",
            left: 160,
            top: 220,
            width: 240,
            height: 240,
            borderRadius: "50%",
            border: `16px solid ${withAlpha(palette.accent, 0.22)}`,
            transform: `rotateX(58deg) rotateZ(${frame * 0.25}deg)`,
          }}
        />
      )}

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${staticFile(MODUL03_CONFIG.paperGrainPath)})`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
          opacity: 0.24,
        }}
      />

      {rackDimOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(4, 10, 18, ${rackDimOpacity.toFixed(3)})`,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
