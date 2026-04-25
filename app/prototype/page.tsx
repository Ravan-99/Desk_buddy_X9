"use client";

import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";
import Image from "next/image";

export default function PrototypePage() {
    const images = [
        { src: "/prototype_assets/IMG20260417072859.jpg", alt: "Prototype Image 2" },
        { src: "/prototype_assets/IMG_20260418_161108.jpg", alt: "Prototype Image 3" },
        { src: "/prototype_assets/IMG_20260418_161245.jpg", alt: "Prototype Image 4" },
        { src: "/prototype_assets/IMG_20260418_161335.jpg", alt: "Prototype Image 5" },
        { src: "/prototype_assets/received_939446995674613.jpeg", alt: "Prototype Image 6" },
        { src: "/prototype_assets/Screenshot_2026-04-18-16-09-57-07_99c04817c0de5652397fc8b56c3b3817.jpg", alt: "Prototype Image 7" }
    ];

    const videos = [
        { type: "youtube", src: "f6f-ZYVmAFc", title: "Project Demonstration (YouTube)" },
        { type: "local", src: "/prototype_assets/Cliff Sensing AND steps back.mp4", title: "Cliff Sensing & Fall Prevention" },
        { type: "local", src: "/prototype_assets/IF taken got angry.mp4", title: "Behavioral Response: Angry" },
        { type: "local", src: "/prototype_assets/Sensing OBstacle in its path and getting sad as it cant move forward.mp4", title: "Obstacle Detection & Sad Response" }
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
                    Demonstration Video
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                    {videos.map((video, idx) => (
                        <Card key={idx} className="p-0 overflow-hidden">
                            <div className="relative pt-[56.25%] bg-black">
                                {video.type === "youtube" ? (
                                    <iframe
                                        className="absolute top-0 left-0 w-full h-full"
                                        src={`https://www.youtube.com/embed/${video.src}`}
                                        title={video.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                    ></iframe>
                                ) : (
                                    <video
                                        className="absolute top-0 left-0 w-full h-full"
                                        controls
                                        src={video.src}
                                        title={video.title}
                                    />
                                )}
                            </div>
                            <div className="p-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                                    {video.title}
                                </h3>
                                <p className="text-sm text-gray-500">
                                    {video.type === "youtube" ? "YouTube Demonstration" : "Local Demonstration"}
                                </p>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
}
