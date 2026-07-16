import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';

// A single glowing portal ring representing one mission on the 3D map.
// color logic: green = completed, dark gray = locked, neon (blue/purple) = available.
export default function MissionPortal({ position, label, icon, status, onEnter }) {
  const ringRef = useRef();
  const [hovered, setHovered] = useState(false);

  const color = status === 'completed' ? '#39ff88' : status === 'locked' ? '#3a3a4a' : '#00e5ff';
  const emissiveIntensity = status === 'locked' ? 0.1 : hovered ? 1.6 : 0.9;

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (status === 'locked' ? 0.05 : 0.3);
    }
  });

  return (
    <group
      position={position}
      onClick={() => status !== 'locked' && onEnter()}
      onPointerOver={() => status !== 'locked' && setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <Float speed={1.2} floatIntensity={status === 'locked' ? 0.2 : 1} rotationIntensity={0.2}>
        <mesh ref={ringRef}>
          <torusGeometry args={[1, 0.12, 24, 64]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={emissiveIntensity} />
        </mesh>
        <mesh>
          <circleGeometry args={[0.85, 32]} />
          <meshBasicMaterial color={color} transparent opacity={status === 'locked' ? 0.05 : 0.15} />
        </mesh>
        <Text position={[0, 0, 0.2]} fontSize={0.5} anchorX="center" anchorY="middle">
          {icon}
        </Text>
        <Text
          position={[0, -1.4, 0]}
          fontSize={0.22}
          color={status === 'locked' ? '#6a6a7a' : '#eaf6ff'}
          anchorX="center"
          anchorY="middle"
          font={undefined}
        >
          {label}
        </Text>
      </Float>
    </group>
  );
}
