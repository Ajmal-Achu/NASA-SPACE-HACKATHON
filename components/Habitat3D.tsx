'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Text } from '@react-three/drei';
import { HabitatModule } from '@/types';
import { MODULE_CONFIGS } from '@/lib/moduleConfig';
import * as THREE from 'three';

interface Module3DProps {
  module: HabitatModule;
}

function Module3D({ module }: Module3DProps) {
  const config = MODULE_CONFIGS[module.type];

  return (
    <group position={[module.x - 10, 0, module.y - 10]} rotation={[0, (module.rotation * Math.PI) / 180, 0]}>
      <mesh>
        <boxGeometry args={[module.width, 2.5, module.height]} />
        <meshStandardMaterial
          color={config.color}
          emissive={config.color}
          emissiveIntensity={0.2}
          transparent
          opacity={0.8}
        />
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(module.width, 2.5, module.height)]} />
          <lineBasicMaterial color={config.color} linewidth={2} />
        </lineSegments>
      </mesh>
      
      {/* Module name label */}
      <Text
        position={[0, 2.8, 0]}
        fontSize={0.4}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.05}
        outlineColor="#000000"
      >
        {module.type}
      </Text>
      
      {/* Module icon */}
      <Text
        position={[0, 1.5, 0]}
        fontSize={0.8}
        anchorX="center"
        anchorY="middle"
      >
        {config.icon}
      </Text>
    </group>
  );
}

interface Habitat3DProps {
  modules: HabitatModule[];
  autoRotate: boolean;
}

export default function Habitat3D({ modules, autoRotate }: Habitat3DProps) {
  return (
    <div className="w-full h-full bg-gradient-to-b from-space-dark to-space-medium rounded-xl overflow-hidden">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[20, 15, 20]} />
        <OrbitControls
          enablePan
          enableZoom
          enableRotate
          autoRotate={autoRotate}
          autoRotateSpeed={2}
        />

        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-10, 10, -10]} intensity={0.5} color="#6366f1" />
        <pointLight position={[10, 5, 10]} intensity={0.3} color="#8b5cf6" />

        {/* Ground plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.3, 0]} receiveShadow>
          <planeGeometry args={[50, 50]} />
          <meshStandardMaterial
            color="#1e2760"
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Grid helper */}
        <gridHelper args={[50, 50, '#6366f1', '#4338ca']} position={[0, -1.25, 0]} />

        {/* Modules */}
        {modules.map((module) => (
          <Module3D key={module.id} module={module} />
        ))}

        {/* Stars background */}
        <mesh>
          <sphereGeometry args={[100, 32, 32]} />
          <meshBasicMaterial color="#0b0d1a" side={THREE.BackSide} />
        </mesh>
      </Canvas>

      {modules.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center text-gray-500">
            <div className="text-4xl mb-2">🌌</div>
            <div className="text-lg font-bold">3D View</div>
            <div className="text-sm">Add modules to see 3D visualization</div>
          </div>
        </div>
      )}
    </div>
  );
}
