import PageHeader from "@/components/common/PageHeader";
import ProfileCard from "@/components/ui/ProfileCard";
import Card from "@/components/ui/Card";
import { supervisor, teamMembers } from "@/data/teamMembers";
import Image from "next/image";

export default function PeoplePage() {
    return (
        <div className="bg-gray-50 dark:bg-slate-900 min-h-screen">
            <PageHeader
                title="Our Team"
                description="Meet the visionaries, engineers, and researchers driving the RoBox initiative."
            />

            <div className="section container-custom pb-32">
                {/* 1. Featured Supervisor Section */}
                <div className="mb-24">
                    <div className="flex items-center gap-4 mb-10 justify-center">
                        <div className="h-[1px] w-12 bg-blue-600 dark:bg-cyan-500"></div>
                        <h2 className="text-sm font-black uppercase tracking-[5px] text-blue-900 dark:text-cyan-400">
                            Project Supervisor
                        </h2>
                        <div className="h-[1px] w-12 bg-blue-600 dark:bg-cyan-500"></div>
                    </div>

                    <div className="relative max-w-5xl mx-auto rounded-[3rem] overflow-hidden bg-white dark:bg-slate-950 border border-gray-100 dark:border-slate-800 shadow-2xl">
                        <div className="grid md:grid-cols-5 items-stretch">
                            {/* Supervisor Portrait */}
                            <div className="md:col-span-2 relative min-h-[400px]">
                                <Image
                                    src={supervisor.photo}
                                    alt={supervisor.name}
                                    fill
                                    className="object-cover"
                                    style={{
                                        maskImage: 'linear-gradient(to right, black 80%, transparent 100%)',
                                        WebkitMaskImage: 'linear-gradient(to right, black 80%, transparent 100%)',
                                    }}
                                />
                                <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply"></div>
                            </div>

                            {/* Supervisor Content */}
                            <div className="md:col-span-3 p-10 lg:p-16 flex flex-col justify-center">
                                <div className="mb-6">
                                    <h3 className="text-3xl lg:text-4xl font-black text-gray-900 dark:text-white mb-2 leading-tight">
                                        {supervisor.name}
                                    </h3>
                                    <p className="text-lg font-bold text-blue-600 dark:text-cyan-400">
                                        {supervisor.designation}
                                    </p>
                                    <p className="text-sm text-gray-400 dark:text-gray-500 font-mono tracking-tighter">
                                        {supervisor.department} • {supervisor.institution}
                                    </p>
                                </div>

                                <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed mb-8 italic">
                                    "{supervisor.bio}"
                                </p>

                                <div className="space-y-6">
                                    <div>
                                        <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">
                                            Core Research Focus
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {supervisor.researchInterests.map((interest, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-4 py-1.5 bg-blue-50 dark:bg-slate-800 text-blue-900 dark:text-cyan-300 border border-blue-100 dark:border-white/5 rounded-full text-xs font-bold"
                                                >
                                                    {interest}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-6 pt-4 border-t border-gray-100 dark:border-slate-800">
                                        <a
                                            href={`mailto:${supervisor.email}`}
                                            className="flex items-center gap-2 text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                                        >
                                            <span className="p-2 bg-gray-100 dark:bg-slate-800 rounded-lg">📧</span>
                                            {supervisor.email}
                                        </a>
                                        {supervisor.profileLink && (
                                            <a
                                                href={supervisor.profileLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                                            >
                                                <span className="p-2 bg-gray-100 dark:bg-slate-800 rounded-lg">🔗</span>
                                                Academic Profile
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Research Team Grid */}
                <div>
                    <div className="flex items-center gap-4 mb-16 justify-center">
                        <div className="h-[1px] w-12 bg-blue-600 dark:bg-cyan-500"></div>
                        <h2 className="text-sm font-black uppercase tracking-[5px] text-blue-900 dark:text-cyan-400">
                            Research Group
                        </h2>
                        <div className="h-[1px] w-12 bg-blue-600 dark:bg-cyan-500"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {teamMembers.map((member) => (
                            <ProfileCard
                                key={member.id}
                                name={member.name}
                                role={member.role}
                                contribution={member.contribution}
                                photo={member.photo}
                                linkedin={member.linkedin}
                                researchgate={member.researchgate}
                                github={member.github}
                            />
                        ))}
                    </div>
                </div>

                {/* Integration Note */}
                <div className="mt-32 max-w-2xl mx-auto p-8 rounded-3xl bg-blue-50/50 dark:bg-cyan-950/10 border border-blue-100 dark:border-cyan-900/30 text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        The RoBox Team represents a multidisciplinary synergy between software engineering, mechanical design, and AI research.
                        Join us in exploring the future of social robotics.
                    </p>
                </div>
            </div>
        </div>
    );
}
