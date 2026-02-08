import Link from "next/link";
import SceneWrapper from "@/components/3d/SceneWrapper";

export default function LandingPage() {
  return (
    <SceneWrapper>
      {/* Overlay Content */}
      <div className="flex flex-col items-center justify-center h-full pt-48 md:pt-64 pointer-events-auto">
        <div className="text-center px-4">
          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl fade-in">
            RoboX
          </h1>
          <h2 className="text-2xl md:text-4xl font-light text-cyan-300 mb-8 drop-shadow-lg fade-in">
            Autonomous Desk Assistant
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 fade-in">
            Advancing the future of intelligent autonomous systems through cutting-edge research,
            innovative design, and rigorous academic methodology.
          </p>

          {/* CTA Button */}
          <Link
            href="/home"
            className="btn btn-primary text-lg px-8 py-4 inline-block shadow-2xl hover:scale-105 transition-transform fade-in"
          >
            Explore Project →
          </Link>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </SceneWrapper>
  );
}
