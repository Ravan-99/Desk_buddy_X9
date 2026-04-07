import PageHeader from "@/components/common/PageHeader";
import { weeklyProgress } from "@/data/weeklyProgress";

export default function WeeklyUpdatesPage() {
    return (
        <>
            <PageHeader
                title="Weekly Updates"
                description="A detailed log of progress, milestones, and accomplishments for the Robox project — week by week."
            />

            <div className="section container-custom">
                <div className="mb-10">
                    <p className="text-gray-700 dark:text-gray-300 text-lg">
                        Follow our journey from team formation through hardware assembly. Each entry captures what we
                        accomplished that week, keeping our faculty and stakeholders up to date.
                    </p>
                </div>

                {/* Vertical Timeline */}
                <div className="relative">
                    {/* Central line */}
                    <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-400 to-blue-900 opacity-30" />

                    <div className="space-y-8">
                        {weeklyProgress.map((item) => (
                            <div key={item.week} className="relative flex gap-6 md:gap-10 items-start group">
                                {/* Week Badge / Timeline dot */}
                                <div className="flex-shrink-0 flex flex-col items-center">
                                    <div
                                        className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center shadow-lg font-black z-10 border-2 transition-all duration-300
                                            ${item.isCurrent
                                                ? "bg-cyan-500 border-cyan-300 text-white scale-110"
                                                : "bg-blue-900 dark:bg-slate-800 border-blue-700 dark:border-cyan-900 text-white group-hover:scale-105"
                                            }`}
                                    >
                                        <span className="text-[10px] uppercase tracking-widest opacity-70">Week</span>
                                        <span className="text-2xl leading-none">{item.week}</span>
                                    </div>
                                    {item.isCurrent && (
                                        <span className="mt-1 text-[10px] font-bold text-cyan-500 uppercase tracking-widest">Current</span>
                                    )}
                                </div>

                                {/* Card */}
                                <div
                                    className={`flex-1 mb-2 rounded-2xl border shadow-md transition-all duration-300 group-hover:shadow-xl
                                        ${item.isCurrent
                                            ? "border-cyan-500/40 bg-cyan-950/20 dark:bg-cyan-900/10"
                                            : "border-white/10 dark:border-slate-700 bg-white dark:bg-slate-800/60"
                                        }`}
                                >
                                    {/* Status banner */}
                                    <div
                                        className={`px-6 py-4 rounded-t-2xl border-b
                                            ${item.isCurrent
                                                ? "bg-cyan-500/10 border-cyan-500/20"
                                                : "bg-blue-50 dark:bg-slate-700/50 border-blue-100 dark:border-slate-700"
                                            }`}
                                    >
                                        <p className={`font-semibold text-base ${item.isCurrent ? "text-cyan-400" : "text-blue-900 dark:text-cyan-400"}`}>
                                            📌 {item.status}
                                        </p>
                                    </div>

                                    {/* Tasks Done */}
                                    <div className="px-6 py-5">
                                        <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">
                                            Tasks Done
                                        </h3>
                                        <ul className="space-y-2.5">
                                            {item.tasksDone.map((task, i) => (
                                                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                                                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${item.isCurrent ? "bg-cyan-400" : "bg-blue-500"}`} />
                                                    {task}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
