"use client";

import dynamic from "next/dynamic";
import { ReactNode } from "react";

// Dynamically import with no SSR
const RobotScene = dynamic(() => import("./RobotScene"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-blue-900 to-slate-900">
            <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-cyan-400 mx-auto mb-4"></div>
                <p className="text-cyan-400">Loading 3D Scene...</p>
            </div>
        </div>
    ),
});

interface SceneWrapperProps {
    children?: ReactNode;
}

export default function SceneWrapper({ children }: SceneWrapperProps) {
    return (
        <div className="relative w-full h-screen">
            <RobotScene />
            {children && (
                <div className="absolute inset-0 pointer-events-none">
                    {children}
                </div>
            )}
        </div>
    );
}
