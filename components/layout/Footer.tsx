import Link from "next/link";
import { FaYoutube, FaInstagram, FaFacebook, FaTwitter, FaGithub } from "react-icons/fa";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { href: "https://youtube.com", label: "YouTube", icon: <FaYoutube size={18} /> },
        { href: "https://instagram.com", label: "Instagram", icon: <FaInstagram size={18} /> },
        { href: "https://x.com", label: "X (Twitter)", icon: <FaTwitter size={18} /> },
        { href: "https://facebook.com", label: "Facebook", icon: <FaFacebook size={18} /> },
        { href: "https://github.com", label: "GitHub", icon: <FaGithub size={18} /> },
    ];

    const projectLinks = [
        { href: "/methodology", label: "Methodology" },
        { href: "/results", label: "Results" },
        { href: "/survey", label: "Survey Data" },
        { href: "/weekly-updates", label: "Weekly Updates" },
        { href: "/prototype", label: "Prototype Gallery" },
    ];

    const resourceLinks = [
        { href: "/people", label: "Team Members" },
        { href: "/literature", label: "Literature Review" },
        { href: "/references", label: "References" },
        { href: "/components-list", label: "Components List" },
        { href: "/future", label: "Future Work" },
    ];

    const paperLinks = [
        { href: "/papers/Research-Project-Robotics.pdf", label: "IEEE Format Paper", target: "_blank" },
        { href: "/papers/Springer-Format_Research-Project_Robotics.pdf", label: "Springer Format Paper", target: "_blank" },
    ];

    return (
        <footer className="relative bg-gradient-to-b from-slate-900 to-black text-gray-400 mt-auto border-t border-white/5 overflow-hidden">
            {/* Decorative glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[80px] bg-cyan-500/5 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
                {/* Top grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-9 h-9 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
                                <span className="text-white font-black text-lg">R</span>
                            </div>
                            <div>
                                <span className="text-white font-black text-xl tracking-tight">RoBox</span>
                                <p className="text-[10px] uppercase tracking-widest text-cyan-500 font-semibold leading-none">Research Project</p>
                            </div>
                        </div>
                        <p className="text-sm text-gray-500 leading-relaxed mb-6">
                            A companion robot leveraging dual ESP32-S3 architecture, Edge Impulse FOMO vision, and ElevenLabs voice AI for natural human-robot interaction.
                        </p>
                        {/* Social icons */}
                        <div className="flex items-center gap-2">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={link.label}
                                    className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-cyan-400/5 transition-all duration-200"
                                >
                                    {link.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Project Pages */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Project</h4>
                        <ul className="space-y-2.5">
                            {projectLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-500 hover:text-cyan-400 transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-cyan-400 transition-colors" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Resources</h4>
                        <ul className="space-y-2.5">
                            {resourceLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-500 hover:text-cyan-400 transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-cyan-400 transition-colors" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Research Papers */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Research Papers</h4>
                        <ul className="space-y-3">
                            {paperLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        target={link.target}
                                        rel="noopener noreferrer"
                                        className="group flex items-start gap-3 p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all duration-200"
                                    >
                                        <svg className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                        <span className="text-sm text-gray-500 group-hover:text-cyan-400 transition-colors leading-snug">{link.label}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-5 p-3 rounded-xl border border-white/5 bg-white/[0.02]">
                            <p className="text-xs text-gray-600 uppercase tracking-widest font-semibold mb-1">Affiliation</p>
                            <p className="text-sm text-gray-500">Department of Engineering</p>
                            <p className="text-xs text-gray-600 mt-1">Academic Research · {currentYear}</p>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-gray-600">
                        © {currentYear} <span className="text-gray-500">RoBox Research Team.</span> All rights reserved.
                    </p>
                    <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                        <p className="text-xs text-gray-600">
                            Designed for academic evaluation and research dissemination.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
