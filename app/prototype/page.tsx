"use client";

import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";
import Image from "next/image";

export default function PrototypePage() {
    const images = [
        { src: "/images/robot_placeholder_2_1769887163264.png", alt: "Prototype Side View" },
        { src: "/images/robot_placeholder_1_1769887146845.png", alt: "Prototype Front View" },
        { src: "/images/robot_placeholder_2_1769887163264.png", alt: "Sensor Array Detail" },
        { src: "/images/robot_placeholder_1_1769887146845.png", alt: "Chassis Assembly" },
        { src: "/images/robot_placeholder_2_1769887163264.png", alt: "Electronic Circuitry" },
        { src: "/images/robot_placeholder_1_1769887146845.png", alt: "Field Testing" },
    ];

    const videos = [
        { id: "dQw4w9WgXcQ", title: "Autonomous Navigation Demo 1" }, // Placeholder YouTube ID
        { id: "dQw4w9WgXcQ", title: "Obstacle Avoidance Test" },      // Placeholder YouTube ID
    ];

    return (
        <>
            <PageHeader
                title="Prototype Gallery"
                description="Visual documentation of the robot prototype and demonstration videos"
            />

            <div className="section container-custom">
                {/* Image Gallery */}
                <h2 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-6 border-b pb-2 border-gray-200 dark:border-slate-700">
                    Image Gallery
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {images.map((img, idx) => (
                        <Card key={idx} className="overflow-hidden p-0" hover={true}>
                            <div className="relative h-64 w-full">
                                <Image
                                    src={img.src}
                                    alt={img.alt}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-4">
                                <p className="text-center font-semibold text-gray-700 dark:text-gray-300">
                                    {img.alt}
                                </p>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Video Gallery */}
                <h2 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-6 border-b pb-2 border-gray-200 dark:border-slate-700">
                    Demonstration Videos
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {videos.map((video, idx) => (
                        <Card key={idx} className="p-0 overflow-hidden">
                            <div className="relative pt-[56.25%] bg-black">
                                <iframe
                                    className="absolute top-0 left-0 w-full h-full"
                                    src={`https://www.youtube.com/embed/${video.id}`}
                                    title={video.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                ></iframe>
                            </div>
                            <div className="p-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                                    {video.title}
                                </h3>
                                <p className="text-sm text-gray-500">
                                    YouTube Demonstration
                                </p>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
}
