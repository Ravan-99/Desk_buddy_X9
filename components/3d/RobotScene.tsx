"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Stars } from "@react-three/drei";
import { Suspense } from "react";
import RobotModel from "./RobotModel";

export default function RobotScene() {
    return (
        <Canvas className="w-full h-full">
            <PerspectiveCamera makeDefault position={[0, 1, 6.5]} />

            {/* Lighting */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[-10, -10, -5]} intensity={0.5} color="#06b6d4" />

            {/* 3D Scene */}
            <Suspense fallback={null}>
                <RobotModel />
                <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
            </Suspense>

            {/* Camera Controls */}
            <OrbitControls
                enableZoom={false}
                autoRotate
                autoRotateSpeed={0.5}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 3}
            />
        </Canvas>
    );
}
