"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";

export default function RobotModel() {
    const meshRef = useRef<Mesh>(null);

    // Subtle animation
    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
            meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.2;
        }
    });

    return (
        <group>
            {/* Robot Base - Body */}
            <mesh ref={meshRef} position={[0, 0, 0]}>
                <boxGeometry args={[1.5, 2, 1]} />
                <meshStandardMaterial
                    color="#1e3a8a"
                    metalness={0.7}
                    roughness={0.3}
                />
            </mesh>

            {/* Robot Head */}
            <mesh position={[0, 1.5, 0]}>
                <sphereGeometry args={[0.6, 32, 32]} />
                <meshStandardMaterial
                    color="#3b82f6"
                    metalness={0.8}
                    roughness={0.2}
                />
            </mesh>

            {/* Robot Eyes */}
            <mesh position={[-0.25, 1.5, 0.5]}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={2} />
            </mesh>
            <mesh position={[0.25, 1.5, 0.5]}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={2} />
            </mesh>

            {/* Robot Arms */}
            <mesh position={[-1, 0.3, 0]}>
                <cylinderGeometry args={[0.15, 0.15, 1.5, 16]} />
                <meshStandardMaterial color="#1e40af" metalness={0.6} roughness={0.4} />
            </mesh>
            <mesh position={[1, 0.3, 0]}>
                <cylinderGeometry args={[0.15, 0.15, 1.5, 16]} />
                <meshStandardMaterial color="#1e40af" metalness={0.6} roughness={0.4} />
            </mesh>

            {/* Robot Base */}
            <mesh position={[0, -1.5, 0]}>
                <cylinderGeometry args={[0.8, 1, 0.5, 32]} />
                <meshStandardMaterial color="#0c1e47" metalness={0.9} roughness={0.2} />
            </mesh>
        </group>
    );
}
