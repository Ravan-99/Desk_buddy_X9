import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";

export default function HomePage() {
    return (
        <>
            <PageHeader
                title="Project Overview"
                description="Comprehensive documentation of our autonomous robotics research project"
            />

            <div className="section container-custom">
                {/* Abstract */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">Abstract</h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        This project presents a comprehensive study on autonomous mobile robotics, focusing on the
                        development of an intelligent navigation system capable of operating in dynamic environments.
                        Our research integrates advanced sensor fusion techniques, machine learning algorithms, and
                        robust control systems to achieve reliable autonomous operation. The system demonstrates
                        significant improvements in navigation accuracy and obstacle avoidance compared to
                        traditional approaches, with applications in education, research, and industry.
                    </p>
                </Card>

                {/* Motivation */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">Motivation</h2>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        The rapid advancement of autonomous systems has created unprecedented opportunities for
                        innovation across multiple domains. However, several challenges persist:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
                        <li>Navigation in dynamic and unstructured environments remains challenging</li>
                        <li>Real-time decision-making requires sophisticated algorithms and computational efficiency</li>
                        <li>Human-robot interaction and safety considerations are paramount</li>
                        <li>Integration of multiple sensors and data sources presents technical complexity</li>
                    </ul>
                    <p className="text-gray-700 dark:text-gray-300">
                        Our project addresses these challenges through a multidisciplinary approach combining robotics,
                        artificial intelligence, and control theory to develop a practical, reliable autonomous system.
                    </p>
                </Card>

                {/* Objectives */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">Objectives</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-4 bg-blue-50 dark:bg-slate-700 rounded-lg">
                            <h3 className="font-semibold text-blue-900 dark:text-cyan-400 mb-2">
                                1. System Development
                            </h3>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                Design and implement a fully functional autonomous mobile robot with integrated
                                sensors, processors, and actuators.
                            </p>
                        </div>
                        <div className="p-4 bg-blue-50 dark:bg-slate-700 rounded-lg">
                            <h3 className="font-semibold text-blue-900 dark:text-cyan-400 mb-2">
                                2. Navigation Algorithms
                            </h3>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                Develop and optimize path planning and obstacle avoidance algorithms for
                                real-time autonomous navigation.
                            </p>
                        </div>
                        <div className="p-4 bg-blue-50 dark:bg-slate-700 rounded-lg">
                            <h3 className="font-semibold text-blue-900 dark:text-cyan-400 mb-2">
                                3. AI Integration
                            </h3>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                Implement machine learning models for intelligent decision-making and
                                environmental perception.
                            </p>
                        </div>
                        <div className="p-4 bg-blue-50 dark:bg-slate-700 rounded-lg">
                            <h3 className="font-semibold text-blue-900 dark:text-cyan-400 mb-2">
                                4. Evaluation & Testing
                            </h3>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                Conduct comprehensive testing and performance evaluation in various operational
                                scenarios and environments.
                            </p>
                        </div>
                    </div>
                </Card>

                {/* System Architecture */}
                <Card>
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        System Architecture Overview
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        Our system architecture comprises four main subsystems working in harmony:
                    </p>

                    <div className="space-y-4">
                        <div className="border-l-4 border-blue-900 pl-4">
                            <h4 className="font-bold text-gray-900 dark:text-white">Perception Layer</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Sensors (LiDAR, cameras, IMU, ultrasonic) for environmental sensing and data acquisition
                            </p>
                        </div>
                        <div className="border-l-4 border-cyan-600 pl-4">
                            <h4 className="font-bold text-gray-900 dark:text-white">Processing Layer</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Onboard computer running ROS for sensor fusion, localization, and mapping (SLAM)
                            </p>
                        </div>
                        <div className="border-l-4 border-blue-900 pl-4">
                            <h4 className="font-bold text-gray-900 dark:text-white">Decision Layer</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                AI/ML algorithms for path planning, obstacle avoidance, and intelligent navigation
                            </p>
                        </div>
                        <div className="border-l-4 border-cyan-600 pl-4">
                            <h4 className="font-bold text-gray-900 dark:text-white">Control Layer</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Motor controllers and actuators executing motion commands with feedback control
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 p-4 bg-gray-100 dark:bg-slate-700 rounded-lg text-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                            [System architecture diagram will be placed here]
                        </p>
                    </div>
                </Card>
            </div>
        </>
    );
}
