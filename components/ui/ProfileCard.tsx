import Image from "next/image";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiResearchgate } from "react-icons/si";

interface ProfileCardProps {
    name: string;
    role: string;
    contribution: string;
    photo: string;
    linkedin?: string;
    researchgate?: string;
    github?: string;
}

export default function ProfileCard({
    name,
    role,
    contribution,
    photo,
    linkedin,
    researchgate,
    github,
}: ProfileCardProps) {
    return (
        <div className="group relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
            {/* Image Container with Perfect Blending */}
            <div className="relative aspect-[5/6] overflow-hidden bg-slate-200 dark:bg-slate-800">
                <Image
                    src={photo}
                    alt={name}
                    width={400}
                    height={480}
                    className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105 grayscale-[0.2] group-hover:grayscale-0"
                    style={{
                        maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
                    }}
                />
                
                {/* Decorative Accent */}
                <div className="absolute top-4 left-4 z-20">
                    <div className="w-10 h-1 bg-blue-600 dark:bg-cyan-500 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
                </div>
            </div>

            {/* Content Overlay / Body */}
            <div className="px-5 pb-6 -mt-12 relative z-10 text-center md:text-left">
                <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-4 border border-white/20 dark:border-white/5 shadow-xl">
                    <h3 className="text-lg font-black text-gray-900 dark:text-white mb-0.5 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                        {name}
                    </h3>
                    <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-blue-600 dark:text-cyan-500 mb-2.5">
                        {role}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-4 italic line-clamp-3">
                        &ldquo;{contribution}&rdquo;
                    </p>

                    {/* Footer / Social Integration */}
                    <div className="flex items-center justify-between border-t border-gray-100 dark:border-slate-800 pt-3.5">
                        <div className="flex gap-2.5">
                            {linkedin && (
                                <a
                                    href={linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110"
                                    aria-label="LinkedIn"
                                >
                                    <FaLinkedin size={14} />
                                </a>
                            )}
                            {researchgate && (
                                <a
                                    href={researchgate}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 rounded-lg hover:bg-cyan-500 hover:text-slate-900 transition-all transform hover:scale-110"
                                    aria-label="ResearchGate"
                                >
                                    <SiResearchgate size={14} />
                                </a>
                            )}
                            {github && (
                                <a
                                    href={github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-slate-950 hover:text-white transition-all transform hover:scale-110"
                                    aria-label="GitHub"
                                >
                                    <FaGithub size={14} />
                                </a>
                            )}
                        </div>
                        
                        <div className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
