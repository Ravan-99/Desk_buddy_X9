interface TimelineItem {
    week: number;
    dateRange: string;
    tasksCompleted: string[];
    challenges: string[];
    learnings: string[];
    nextSteps: string[];
}

interface TimelineProps {
    items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
    return (
        <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-900 via-cyan-600 to-blue-900"></div>

            {/* Timeline Items */}
            <div className="space-y-8">
                {items.map((item) => (
                    <div key={item.week} className="relative pl-20">
                        {/* Week Circle Marker */}
                        <div className="absolute left-0 w-16 h-16 bg-gradient-to-br from-blue-900 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                            <div className="text-center">
                                <div className="text-xs">Week</div>
                                <div className="text-lg">{item.week}</div>
                            </div>
                        </div>

                        {/* Content Card */}
                        <div className="card">
                            {/* Date Range */}
                            <h3 className="text-xl font-bold text-blue-900 dark:text-cyan-400 mb-3">
                                {item.dateRange}
                            </h3>

                            {/* Tasks Completed */}
                            <div className="mb-4">
                                <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">
                                    ✓ Tasks Completed
                                </h4>
                                <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 text-sm">
                                    {item.tasksCompleted.map((task, idx) => (
                                        <li key={idx}>{task}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* Challenges */}
                            <div className="mb-4">
                                <h4 className="font-semibold text-orange-700 dark:text-orange-400 mb-2">
                                    ⚠ Challenges
                                </h4>
                                <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 text-sm">
                                    {item.challenges.map((challenge, idx) => (
                                        <li key={idx}>{challenge}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* Learnings */}
                            <div className="mb-4">
                                <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">
                                    💡 Learnings
                                </h4>
                                <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 text-sm">
                                    {item.learnings.map((learning, idx) => (
                                        <li key={idx}>{learning}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* Next Steps */}
                            <div>
                                <h4 className="font-semibold text-purple-700 dark:text-purple-400 mb-2">
                                    → Next Steps
                                </h4>
                                <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 text-sm">
                                    {item.nextSteps.map((step, idx) => (
                                        <li key={idx}>{step}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
