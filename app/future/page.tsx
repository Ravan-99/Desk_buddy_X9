import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";

export default function FuturePage() {
    return (
        <>
            <PageHeader
                title="Future Work & Roadmap"
                description="Planned improvements, research extensions, and long-term project goals"
            />

            <div className="section container-custom">
                {/* System Improvements */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Planned System Improvements
                    </h2>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                1. Enhanced Perception System
                            </h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                                <li>Integration of additional RGB-D cameras for 360° visual coverage</li>
                                <li>Upgrade to solid-state LiDAR for improved range and accuracy</li>
                                <li>Implement semantic segmentation for better scene understanding</li>
                                <li>Add thermal imaging capability for low-light operation</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                2. Advanced AI Capabilities
                            </h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                                <li>Deploy deep reinforcement learning for adaptive navigation strategies</li>
                                <li>Implement natural language processing for voice command interface</li>
                                <li>Develop predictive models for human motion anticipation</li>
                                <li>Train specialized models for specific application domains</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                3. Hardware Enhancements
                            </h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                                <li>Upgrade to more powerful embedded computing platform (NVIDIA Jetson Orin)</li>
                                <li>Implement redundant power system for extended operational time</li>
                                <li>Design modular sensor mounting system for easy configuration</li>
                                <li>Add robotic manipulator for object interaction tasks</li>
                            </ul>
                        </div>
                    </div>
                </Card>

                {/* Research Extensions */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Research Extensions
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="p-4 border-l-4 border-blue-900 bg-blue-50 dark:bg-slate-700">
                            <h4 className="font-bold text-blue-900 dark:text-cyan-400 mb-2">
                                Multi-Robot Coordination
                            </h4>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                Extend to multi-agent system with decentralized control, investigating collaborative
                                mapping, task allocation, and swarm intelligence algorithms for cooperative navigation.
                            </p>
                        </div>

                        <div className="p-4 border-l-4 border-cyan-600 bg-cyan-50 dark:bg-slate-700">
                            <h4 className="font-bold text-cyan-600 dark:text-cyan-400 mb-2">
                                Human-Robot Interaction
                            </h4>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                Develop advanced HRI capabilities including gesture recognition, social navigation patterns,
                                and personalized interaction based on user preferences and context.
                            </p>
                        </div>

                        <div className="p-4 border-l-4 border-blue-900 bg-blue-50 dark:bg-slate-700">
                            <h4 className="font-bold text-blue-900 dark:text-cyan-400 mb-2">
                                Outdoor Navigation
                            </h4>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                Expand operational domain to outdoor environments including GPS integration, terrain
                                classification, and weather-adaptive navigation strategies.
                            </p>
                        </div>

                        <div className="p-4 border-l-4 border-cyan-600 bg-cyan-50 dark:bg-slate-700">
                            <h4 className="font-bold text-cyan-600 dark:text-cyan-400 mb-2">
                                Long-Term Autonomy
                            </h4>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                Research self-charging capabilities, predictive maintenance, and continuous learning
                                for extended autonomous operation without human intervention.
                            </p>
                        </div>
                    </div>
                </Card>

                {/* Publication Goals */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Publication & Dissemination Goals
                    </h2>

                    <div className="space-y-4">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-900 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold">
                                1
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Conference Paper Submission
                                </h4>
                                <p className="text-sm text-gray-700 dark:text-gray-300">
                                    Target: IEEE International Conference on Robotics and Automation (ICRA) or
                                    International Conference on Intelligent Robots and Systems (IROS) 2026
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-900 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold">
                                2
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Journal Article
                                </h4>
                                <p className="text-sm text-gray-700 dark:text-gray-300">
                                    Prepare extended manuscript for submission to IEEE Transactions on Robotics or
                                    Robotics and Autonomous Systems journal
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-900 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold">
                                3
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Open Source Release
                                </h4>
                                <p className="text-sm text-gray-700 dark:text-gray-300">
                                    Publish complete codebase on GitHub with comprehensive documentation to contribute
                                    to the robotics research community
                                </p>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Timeline */}
                <Card>
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Development Timeline
                    </h2>

                    <div className="space-y-3">
                        <div className="flex items-center gap-4">
                            <span className="font-bold text-blue-900 dark:text-cyan-400 w-32">Q1 2026</span>
                            <div className="flex-1 h-2 bg-green-200 dark:bg-green-900 rounded-full"></div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">Core system completion</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="font-bold text-blue-900 dark:text-cyan-400 w-32">Q2 2026</span>
                            <div className="flex-1 h-2 bg-blue-200 dark:bg-blue-900 rounded-full"></div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">Advanced AI integration</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="font-bold text-blue-900 dark:text-cyan-400 w-32">Q3 2026</span>
                            <div className="flex-1 h-2 bg-cyan-200 dark:bg-cyan-900 rounded-full"></div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">Multi-robot research extension</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="font-bold text-blue-900 dark:text-cyan-400 w-32">Q4 2026</span>
                            <div className="flex-1 h-2 bg-purple-200 dark:bg-purple-900 rounded-full"></div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">Publication & deployment</span>
                        </div>
                    </div>
                </Card>
            </div>
        </>
    );
}
