'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float, OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function Character({
  position,
  shirtColor,
  pantsColor = '#1E293B',
  hatColor,
  scale = 1,
}: {
  position: [number, number, number];
  shirtColor: string;
  pantsColor?: string;
  hatColor?: string;
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Legs */}
      <mesh position={[-0.08, 0.22, 0]} castShadow>
        <capsuleGeometry args={[0.06, 0.24, 6, 12]} />
        <meshStandardMaterial color={pantsColor} roughness={0.7} />
      </mesh>
      <mesh position={[0.08, 0.22, 0]} castShadow>
        <capsuleGeometry args={[0.06, 0.24, 6, 12]} />
        <meshStandardMaterial color={pantsColor} roughness={0.7} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 0.56, 0]} castShadow>
        <capsuleGeometry args={[0.14, 0.28, 8, 14]} />
        <meshStandardMaterial color={shirtColor} roughness={0.6} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.92, 0]} castShadow>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshStandardMaterial color="#F1C27D" roughness={0.5} />
      </mesh>
      {/* Optional Hat (Chef / Cap) */}
      {hatColor && (
        <mesh position={[0, 1.07, 0]} castShadow>
          <cylinderGeometry args={[0.11, 0.12, 0.14, 14]} />
          <meshStandardMaterial color={hatColor} roughness={0.5} />
        </mesh>
      )}
    </group>
  );
}

function HouseModel({ onSelectRoom }: { onSelectRoom?: (roomId: string) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredRoom, setHoveredRoom] = useState<string | null>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = -Math.PI / 5 + Math.sin(t * 0.35) * 0.04;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.04} floatIntensity={0.22}>
      <group ref={groupRef} position={[0, -0.6, 0]} rotation={[0.06, -Math.PI / 5, 0]}>
        {/* Base Foundation */}
        <RoundedBox args={[5.4, 0.24, 3.4]} radius={0.06} position={[0, -0.12, 0]} receiveShadow>
          <meshStandardMaterial color="#082B50" roughness={0.6} />
        </RoundedBox>

        {/* Ground Floor Slab */}
        <RoundedBox args={[5.0, 0.1, 3.0]} radius={0.03} position={[0, 0.05, 0]} receiveShadow>
          <meshStandardMaterial color="#E9D8C3" roughness={0.75} />
        </RoundedBox>

        {/* Back Wall (Ground + Upper) */}
        <mesh position={[0, 1.85, -1.45]} receiveShadow castShadow>
          <boxGeometry args={[5.0, 3.6, 0.12]} />
          <meshStandardMaterial color="#FAF6F0" roughness={0.8} />
        </mesh>

        {/* Left Outer Wall */}
        <mesh position={[-2.45, 1.85, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.12, 3.6, 3.0]} />
          <meshStandardMaterial color="#F3ECE1" roughness={0.8} />
        </mesh>

        {/* Center Divider Wall (Ground + Upper) */}
        <mesh position={[0, 1.85, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.1, 3.6, 2.9]} />
          <meshStandardMaterial color="#EFE7DA" roughness={0.8} />
        </mesh>

        {/* Second Floor Slab */}
        <RoundedBox args={[5.0, 0.12, 3.0]} radius={0.03} position={[0, 1.8, 0]} receiveShadow castShadow>
          <meshStandardMaterial color="#D9C3A3" roughness={0.7} />
        </RoundedBox>

        {/* Luxury Roof Trim */}
        <RoundedBox args={[5.3, 0.18, 3.3]} radius={0.05} position={[0, 3.7, 0]} castShadow>
          <meshStandardMaterial color="#082B50" roughness={0.5} />
        </RoundedBox>
        <RoundedBox args={[5.36, 0.06, 3.36]} radius={0.02} position={[0, 3.81, 0]}>
          <meshStandardMaterial color="#D99A20" metalness={0.35} roughness={0.35} />
        </RoundedBox>

        {/* 1. GROUND LEFT: KITCHEN (Cook / Chef) */}
        <group
          position={[-1.25, 0.1, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectRoom?.('kitchen');
          }}
          onPointerOver={() => {
            setHoveredRoom('kitchen');
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHoveredRoom(null);
            document.body.style.cursor = 'auto';
          }}
        >
          {/* Counter */}
          <RoundedBox args={[1.8, 0.65, 0.6]} radius={0.03} position={[0, 0.33, -1.0]} castShadow receiveShadow>
            <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
          </RoundedBox>
          {/* Stove Top */}
          <mesh position={[0.3, 0.67, -1.0]}>
            <boxGeometry args={[0.6, 0.04, 0.45]} />
            <meshStandardMaterial color="#1E293B" roughness={0.3} />
          </mesh>
          {/* Fridge */}
          <RoundedBox args={[0.55, 1.35, 0.55]} radius={0.04} position={[-0.9, 0.68, -1.0]} castShadow>
            <meshStandardMaterial color="#CBD5E1" metalness={0.25} roughness={0.35} />
          </RoundedBox>
          <Character position={[0.15, 0.02, -0.3]} shirtColor="#FFFFFF" hatColor="#FFFFFF" />
        </group>

        {/* 2. GROUND RIGHT: LIVING ROOM (Maid / Housekeeping) */}
        <group
          position={[1.25, 0.1, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectRoom?.('living');
          }}
          onPointerOver={() => {
            setHoveredRoom('living');
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHoveredRoom(null);
            document.body.style.cursor = 'auto';
          }}
        >
          {/* Rug */}
          <mesh position={[0, 0.02, 0.15]} receiveShadow>
            <boxGeometry args={[1.6, 0.02, 1.2]} />
            <meshStandardMaterial color="#D99A20" roughness={0.9} />
          </mesh>
          {/* Sofa */}
          <RoundedBox args={[1.4, 0.42, 0.62]} radius={0.06} position={[0.2, 0.22, -0.95]} castShadow>
            <meshStandardMaterial color="#082B50" roughness={0.7} />
          </RoundedBox>
          {/* Coffee Table */}
          <RoundedBox args={[0.7, 0.25, 0.45]} radius={0.03} position={[0.15, 0.14, 0.1]} castShadow>
            <meshStandardMaterial color="#B48352" roughness={0.6} />
          </RoundedBox>
          <Character position={[-0.55, 0.02, 0.25]} shirtColor="#D99A20" />
        </group>

        {/* 3. UPPER LEFT: BEDROOM (Nanny & Child) */}
        <group
          position={[-1.25, 1.86, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectRoom?.('bedroom');
          }}
          onPointerOver={() => {
            setHoveredRoom('bedroom');
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHoveredRoom(null);
            document.body.style.cursor = 'auto';
          }}
        >
          {/* Bed */}
          <RoundedBox args={[1.25, 0.36, 1.5]} radius={0.05} position={[-0.35, 0.18, -0.5]} castShadow>
            <meshStandardMaterial color="#FFFFFF" roughness={0.7} />
          </RoundedBox>
          {/* Bed Blanket */}
          <RoundedBox args={[1.27, 0.14, 0.95]} radius={0.04} position={[-0.35, 0.32, -0.22]} castShadow>
            <meshStandardMaterial color="#082B50" roughness={0.75} />
          </RoundedBox>
          {/* Nanny & Child */}
          <Character position={[0.55, 0.02, 0.2]} shirtColor="#082B50" />
          <Character position={[0.2, 0.02, 0.45]} shirtColor="#D99A20" scale={0.65} />
        </group>

        {/* 4. UPPER RIGHT: CARE SUITE (Elderly Care) */}
        <group
          position={[1.25, 1.86, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectRoom?.('care');
          }}
          onPointerOver={() => {
            setHoveredRoom('care');
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHoveredRoom(null);
            document.body.style.cursor = 'auto';
          }}
        >
          {/* Lounge Chair */}
          <RoundedBox args={[0.7, 0.42, 0.7]} radius={0.06} position={[0.45, 0.21, -0.65]} castShadow>
            <meshStandardMaterial color="#D99A20" roughness={0.65} />
          </RoundedBox>
          {/* Side Table */}
          <mesh position={[-0.45, 0.22, -0.9]} castShadow>
            <cylinderGeometry args={[0.25, 0.25, 0.44, 16]} />
            <meshStandardMaterial color="#B48352" roughness={0.6} />
          </mesh>
          {/* Caregiver & Senior */}
          <Character position={[-0.2, 0.02, 0.2]} shirtColor="#0284C7" />
          <Character position={[0.45, 0.02, 0.05]} shirtColor="#94A3B8" scale={0.92} />
        </group>
      </group>
    </Float>
  );
}

export default function IsometricHouse3D({ onSelectRoom }: { onSelectRoom?: (roomId: string) => void }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-[380px] sm:h-[460px] lg:h-[540px] flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-4 border-[#E9E1D5] border-t-[#D99A20] animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full h-[380px] sm:h-[460px] lg:h-[540px] relative">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [6.8, 5.2, 7.2], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight
          position={[8, 12, 8]}
          intensity={1.35}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-6, 6, -4]} intensity={0.4} color="#F7F0E6" />

        <HouseModel onSelectRoom={onSelectRoom} />

        <ContactShadows
          position={[0, -0.75, 0]}
          opacity={0.35}
          scale={11}
          blur={2.4}
          far={4}
          color="#082B50"
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2.3}
          minAzimuthAngle={-Math.PI / 3}
          maxAzimuthAngle={Math.PI / 6}
        />
      </Canvas>
    </div>
  );
}
