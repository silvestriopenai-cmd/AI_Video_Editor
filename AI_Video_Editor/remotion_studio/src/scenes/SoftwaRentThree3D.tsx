import React, { useLayoutEffect } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS } from '../constants';

export const SOFTWARENT_THREE3D_FRAMES = 450; // 15s @ 30fps

const CameraRig: React.FC<{
  position: [number, number, number];
  lookAt: [number, number, number];
}> = ({ position, lookAt }) => {
  const camera = useThree((s) => s.camera);
  useLayoutEffect(() => {
    camera.position.set(position[0], position[1], position[2]);
    camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    camera.updateProjectionMatrix();
  }, [camera, position, lookAt]);
  return null;
};

const MiniCar3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  color: string;
}> = ({ position, rotationY = 0, color }) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.25, 0.48, 2.5]} />
      <meshStandardMaterial color={color} metalness={0.55} roughness={0.28} />
    </mesh>
    <mesh position={[0, 0.72, -0.1]} castShadow>
      <boxGeometry args={[1.05, 0.38, 1.35]} />
      <meshStandardMaterial color="#141820" metalness={0.3} roughness={0.15} />
    </mesh>
    {[
      [-0.64, 0.22, -0.78],
      [0.64, 0.22, -0.78],
      [-0.64, 0.22, 0.78],
      [0.64, 0.22, 0.78],
    ].map((w, i) => (
      <mesh key={i} position={w as [number, number, number]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.22, 0.22, 0.16, 16]} />
        <meshStandardMaterial color="#111111" roughness={0.85} />
      </mesh>
    ))}
  </group>
);

const RentalShop3D: React.FC<{
  position: [number, number, number];
  accent: string;
  open: boolean;
}> = ({ position, accent, open }) => (
  <group position={position}>
    <mesh position={[0, 1.4, 0]} castShadow receiveShadow>
      <boxGeometry args={[4.4, 2.8, 3.0]} />
      <meshStandardMaterial color={open ? '#231F1B' : '#121216'} roughness={0.55} />
    </mesh>
    <mesh position={[0, 2.95, 0]}>
      <boxGeometry args={[4.7, 0.28, 3.3]} />
      <meshStandardMaterial
        color={accent}
        emissive={accent}
        emissiveIntensity={open ? 1.6 : 0.45}
      />
    </mesh>
    <mesh position={[0, 1.0, 1.52]}>
      <boxGeometry args={[3.2, 1.5, 0.08]} />
      <meshStandardMaterial
        color={open ? '#FF9A3C' : '#0A0B0F'}
        emissive={open ? '#FF6A1A' : '#000000'}
        emissiveIntensity={open ? 1.1 : 0}
        roughness={0.2}
      />
    </mesh>
  </group>
);

const ThreeSceneContent: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const t = frame / fps;

  // Deterministic camera choreography across 3 acts
  let camPos: [number, number, number];
  let camLook: [number, number, number];

  if (frame < 150) {
    const p = interpolate(frame, [0, 150], [0, 1], { extrapolateRight: 'clamp' });
    const angle = interpolate(p, [0, 1], [-0.26, 0.24]);
    camPos = [Math.sin(angle) * 23.0, 9.2 - p * 1.4, Math.cos(angle) * 23.0];
    camLook = [0, 1.8, 0];
  } else if (frame < 300) {
    const p = interpolate(frame, [150, 300], [0, 1], { extrapolateRight: 'clamp' });
    camPos = [interpolate(p, [0, 1], [-4.5, 4.5]), 5.2, interpolate(p, [0, 1], [11.5, 9.2])];
    camLook = [0, 3.2, 0];
  } else {
    const p = interpolate(frame, [300, 450], [0, 1], { extrapolateRight: 'clamp' });
    camPos = [interpolate(p, [0, 1], [3.5, 0]), interpolate(p, [0, 1], [4.5, 6.2]), interpolate(p, [0, 1], [11.5, 13.5])];
    camLook = [0, 2.2, 0];
  }

  // SoftwaRent 3D Core orbital rings
  const coreScale = spring({
    frame: Math.max(0, frame - 145),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const pillar1 = spring({ frame: Math.max(0, frame - 305), fps, config: { damping: 12, stiffness: 150 } });
  const pillar2 = spring({ frame: Math.max(0, frame - 325), fps, config: { damping: 12, stiffness: 150 } });
  const pillar3 = spring({ frame: Math.max(0, frame - 345), fps, config: { damping: 12, stiffness: 150 } });

  return (
    <>
      <color attach="background" args={['#0B0A07']} />
      <fog attach="fog" args={['#0B0A07', 16, 42]} />

      <CameraRig position={camPos} lookAt={camLook} />

      {/* 3-Point Cinematic Lighting */}
      <ambientLight intensity={0.45} color="#B8C4E0" />
      <directionalLight position={[8, 14, 10]} intensity={1.8} color="#FFE2C2" castShadow />
      <pointLight position={[-4.2, 4.5, 3]} intensity={16} color="#EF4444" distance={14} />
      <pointLight position={[4.2, 5.0, 3]} intensity={28} color="#FF5A1F" distance={18} />
      <pointLight position={[0, 5.5, 2]} intensity={frame >= 150 ? 32 : 8} color="#22C55E" distance={16} />

      {/* Floor & Road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#12110E" roughness={0.85} />
      </mesh>
      <gridHelper args={[44, 44, '#FF5A1F', '#261C14']} position={[0, 0.01, 0]} />

      {/* Act 1: Two Rental Shops + Flying Gold Coins */}
      {frame < 165 && (
        <group>
          <RentalShop3D position={[-4.2, 0, -1.2]} accent="#EF4444" open={false} />
          <RentalShop3D position={[4.2, 0, -1.2]} accent="#FF5A1F" open={true} />
          <MiniCar3D position={[-5.1, 0, 2.2]} color="#2E4057" />
          <MiniCar3D position={[-3.2, 0, 2.2]} color="#3B4F6B" />
          <MiniCar3D position={[3.2, 0, 2.2]} color="#FF5A1F" />
          <MiniCar3D position={[5.1, 0, 2.2]} color="#F59E0B" />

          {/* 7 Gold coins flying in parabolic arc */}
          {Array.from({ length: 7 }, (_, i) => {
            const startF = 18 + i * 10;
            const prog = interpolate(frame, [startF, startF + 48], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const vis = prog > 0 && prog < 1;
            const x = interpolate(prog, [0, 1], [-4.2, 4.2]);
            const y = 3.2 + Math.sin(prog * Math.PI) * 3.8;
            return vis ? (
              <mesh key={i} position={[x, y, 0]} rotation={[Math.PI / 2, 0, frame * 0.25 + i]}>
                <cylinderGeometry args={[0.36, 0.36, 0.1, 20]} />
                <meshStandardMaterial
                  color="#FFD166"
                  metalness={0.9}
                  roughness={0.18}
                  emissive="#FF9F1C"
                  emissiveIntensity={1.2}
                />
              </mesh>
            ) : null;
          })}
        </group>
      )}

      {/* Act 2: SoftwaRent 3D AI Core + Fleet Scan */}
      {frame >= 150 && frame < 305 && (
        <group>
          <MiniCar3D position={[-3.0, 0, 0.8]} rotationY={0.25} color="#FF5A1F" />
          <MiniCar3D position={[0, 0, 0.8]} color="#F5F4EF" />
          <MiniCar3D position={[3.0, 0, 0.8]} rotationY={-0.25} color="#FF5A1F" />

          {/* Rotating SoftwaRent AI Core */}
          <group position={[0, 3.8, 0]} scale={[coreScale, coreScale, coreScale]}>
            <mesh rotation={[t * 1.4, t * 1.9, 0]}>
              <octahedronGeometry args={[0.95, 0]} />
              <meshStandardMaterial
                color="#FF5A1F"
                emissive="#FF5A1F"
                emissiveIntensity={1.6}
                metalness={0.6}
                roughness={0.2}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2 + Math.sin(t * 2) * 0.35, t * 1.6, 0]}>
              <torusGeometry args={[1.65, 0.08, 16, 48]} />
              <meshStandardMaterial color="#FFA84C" emissive="#FFA84C" emissiveIntensity={1.5} />
            </mesh>
            <mesh rotation={[Math.PI / 3, -t * 2.1, Math.PI / 4]}>
              <torusGeometry args={[2.1, 0.05, 16, 48]} />
              <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={1.4} />
            </mesh>
          </group>
        </group>
      )}

      {/* Act 3: 3D Growth / Automation Pillars */}
      {frame >= 300 && (
        <group>
          {[
            { x: -2.8, h: 2.6, s: pillar1, c: '#FF5A1F' },
            { x: 0.0, h: 3.8, s: pillar2, c: '#FFA84C' },
            { x: 2.8, h: 5.0, s: pillar3, c: '#22C55E' },
          ].map((p, idx) => (
            <mesh key={idx} position={[p.x, (p.h * p.s) / 2, 0]} castShadow>
              <boxGeometry args={[1.6, Math.max(0.05, p.h * p.s), 1.6]} />
              <meshStandardMaterial color={p.c} emissive={p.c} emissiveIntensity={0.85} roughness={0.25} />
            </mesh>
          ))}
        </group>
      )}
    </>
  );
};

export const SoftwaRentThree3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const headline =
    frame < 150
      ? 'Mentre dormi, il concorrente incassa +450 €'
      : frame < 300
        ? 'SoftwaRent AI risponde in 4 secondi 24/7'
        : 'Contratto, Documenti & Acconto pronti alle 08:00';

  const badge =
    frame < 150 ? 'THREE.JS 3D • ATTO 1' : frame < 300 ? 'THREE.JS 3D • AUTOMAZIONE' : 'THREE.JS 3D • RISULTATO';

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0A07' }}>
      <ThreeCanvas width={width} height={height} shadows camera={{ fov: 42, near: 0.1, far: 100 }}>
        <ThreeSceneContent frame={frame} fps={fps} />
      </ThreeCanvas>

      {/* Top Badge */}
      <div
        style={{
          position: 'absolute',
          top: 120,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            padding: '12px 26px',
            borderRadius: 999,
            backgroundColor: 'rgba(11, 10, 7, 0.82)',
            border: '2px solid #FF5A1F',
            color: '#FF5A1F',
            fontFamily: FONTS.mono,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: '0.06em',
          }}
        >
          {badge}
        </div>
      </div>

      {/* Bottom Kinetic Headline */}
      <div
        style={{
          position: 'absolute',
          bottom: 220,
          left: 72,
          right: 72,
          display: 'flex',
          justifyContent: 'center',
          textAlign: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            padding: '24px 32px',
            borderRadius: 24,
            backgroundColor: 'rgba(11, 10, 7, 0.86)',
            border: '1.5px solid rgba(255, 90, 31, 0.45)',
            color: '#F5F4EF',
            fontFamily: FONTS.heading,
            fontSize: 44,
            fontWeight: 900,
            lineHeight: 1.15,
            boxShadow: '0 20px 50px rgba(0,0,0,0.65)',
          }}
        >
          {headline}
        </div>
      </div>
    </AbsoluteFill>
  );
};
