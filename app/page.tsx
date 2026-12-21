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
            An AI-Based Companion Desk Robot with Computer Vision–Enhanced Multimodal Perception and Sensor-Guided Interaction for Expressive Motion and Behavior
          </p>

          {/* CTA Button */}
          <Link
            href="/methodology"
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

      {/* Project Overview Section — scrollable below the 3D hero */}
      <div className="pointer-events-auto w-full bg-slate-950/90 backdrop-blur-xl border-t border-white/10 mt-0">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-2 text-center">
            Project <span className="text-cyan-400">Overview</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            A snapshot of the Robox initiative — our mission, team, research foundation, and current stage.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Mission */}
            <div className="rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-xl">🎯</div>
                <h3 className="text-lg font-bold text-white">The Mission</h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                We are building <span className="text-cyan-400 font-semibold">Robox</span> — a social and educational companion robot. Grounded in the Micro-robotics + Soft-robotics domain, Robox is designed to engage learners through natural conversation, expressive motion, and interactive storytelling, making education more human and accessible.
              </p>
            </div>

            {/* Team */}
            <div className="rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-xl">👥</div>
                <h3 className="text-lg font-bold text-white">The Team</h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-3">
                A 5-member research group supervised by <span className="text-white font-medium">Dr. Mohammad Shidujaman</span>, with two designated project leaders overseeing timelines and deliverables.
              </p>
              <ul className="space-y-1">
                {[
                  { role: "Software Lead", label: "SW" },
                  { role: "Hardware Lead", label: "HW" },
                  { role: "Writing & Documentation", label: "WR" },
                  { role: "Component Purchasing", label: "CP" },
                  { role: "Assembly Lead", label: "AS" },
                ].map(({ role, label }) => (
                  <li key={role} className="flex items-center gap-2 text-xs text-gray-400">
                    <span className="w-7 h-4 rounded bg-cyan-900/60 text-cyan-400 font-bold text-[9px] flex items-center justify-center">{label}</span>
                    {role}
                  </li>
                ))}
              </ul>
            </div>

            {/* Research */}
            <div className="rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-xl">📚</div>
                <h3 className="text-lg font-bold text-white">The Research</h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Our design is backed by a comprehensive <span className="text-cyan-400 font-semibold">50-paper literature review</span> sourced from IEEE Xplore and Google Scholar, covering publications from <span className="text-white font-medium">2023–2026</span>. The synthesis focuses on natural language processing, human-robot interaction, and interactive educational storytelling.
              </p>
            </div>

            {/* Current Status */}
            <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 hover:bg-cyan-900/20 transition-colors p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-xl">⚙️</div>
                <div>
                  <h3 className="text-lg font-bold text-white">Current Status</h3>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">Project Completion</span>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Currently in the <span className="text-cyan-400 font-semibold">Manuscript Preparation phase</span>. The ESP32-S3 dual-board architecture is successfully integrated and tested. The final research paper is prepared for submission.
              </p>
              <Link
                href="/weekly-updates"
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-cyan-400 hover:text-white transition-colors"
              >
                View Weekly Updates →
              </Link>
            </div>

            {/* Research Papers Downloads */}
            <div className="rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors p-6 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-xl">📄</div>
                <h3 className="text-lg font-bold text-white">Download Research Papers</h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                You can download or view the complete research manuscripts outlining the system architecture, perception methodologies, and user studies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="/papers/Research-Project-Robotics.pdf" 
                  target="_blank"
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-900/40 hover:bg-blue-800/60 text-blue-300 border border-blue-800/50 rounded-lg text-sm transition-colors"
                >
                  <span>IEEE Format PDF</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                </a>
                <a 
                  href="/papers/Springer-Format_Research-Project_Robotics.pdf" 
                  target="_blank"
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-purple-900/40 hover:bg-purple-800/60 text-purple-300 border border-purple-800/50 rounded-lg text-sm transition-colors"
                >
                  <span>Springer Format PDF</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SceneWrapper>
  );
}
