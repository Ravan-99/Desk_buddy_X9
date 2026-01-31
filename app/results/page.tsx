import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";

export default function ResultsPage() {
    return (
        <>
            <PageHeader
                title="Results & Evaluation"
                description="Experimental results, performance metrics, and system validation"
            />

            <div className="section container-custom">
                {/* Experimental Setup */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Experimental Setup
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        We conducted comprehensive testing across three distinct environments to evaluate our
                        system's performance under varying operational conditions:
                    </p>

                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="p-4 bg-blue-50 dark:bg-slate-700 rounded-lg">
                            <h4 className="font-bold text-blue-900 dark:text-cyan-400 mb-2">Environment A</h4>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                Structured indoor space (laboratory) with known static obstacles
                            </p>
                        </div>
                        <div className="p-4 bg-cyan-50 dark:bg-slate-700 rounded-lg">
                            <h4 className="font-bold text-cyan-600 dark:text-cyan-400 mb-2">Environment B</h4>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                Semi-structured corridor with pedestrian traffic (dynamic obstacles)
                            </p>
                        </div>
                        <div className="p-4 bg-blue-50 dark:bg-slate-700 rounded-lg">
                            <h4 className="font-bold text-blue-900 dark:text-cyan-400 mb-2">Environment C</h4>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                Unstructured outdoor area with varying terrain and lighting conditions
                            </p>
                        </div>
                    </div>
                </Card>

                {/* Performance Metrics */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Performance Metrics
                    </h2>

                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg">
                            <thead className="bg-blue-900 text-white">
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-semibold">Metric</th>
                                    <th className="px-6 py-3 text-center text-sm font-semibold">Environment A</th>
                                    <th className="px-6 py-3 text-center text-sm font-semibold">Environment B</th>
                                    <th className="px-6 py-3 text-center text-sm font-semibold">Environment C</th>
                                    <th className="px-6 py-3 text-center text-sm font-semibold">Average</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                                <tr className="hover:bg-gray-50 dark:hover:bg-slate-700">
                                    <td className="px-6 py-4 text-sm font-medium">Navigation Success Rate</td>
                                    <td className="px-6 py-4 text-sm text-center">98.5%</td>
                                    <td className="px-6 py-4 text-sm text-center">94.2%</td>
                                    <td className="px-6 py-4 text-sm text-center">89.7%</td>
                                    <td className="px-6 py-4 text-sm text-center font-bold text-green-600">94.1%</td>
                                </tr>
                                <tr className="hover:bg-gray-50 dark:hover:bg-slate-700">
                                    <td className="px-6 py-4 text-sm font-medium">Path Optimality (%)</td>
                                    <td className="px-6 py-4 text-sm text-center">96.3%</td>
                                    <td className="px-6 py-4 text-sm text-center">91.8%</td>
                                    <td className="px-6 py-4 text-sm text-center">87.5%</td>
                                    <td className="px-6 py-4 text-sm text-center font-bold text-green-600">91.9%</td>
                                </tr>
                                <tr className="hover:bg-gray-50 dark:hover:bg-slate-700">
                                    <td className="px-6 py-4 text-sm font-medium">Localization Accuracy (cm)</td>
                                    <td className="px-6 py-4 text-sm text-center">±3.2</td>
                                    <td className="px-6 py-4 text-sm text-center">±5.8</td>
                                    <td className="px-6 py-4 text-sm text-center">±8.4</td>
                                    <td className="px-6 py-4 text-sm text-center font-bold text-green-600">±5.8</td>
                                </tr>
                                <tr className="hover:bg-gray-50 dark:hover:bg-slate-700">
                                    <td className="px-6 py-4 text-sm font-medium">Obstacle Detection Rate</td>
                                    <td className="px-6 py-4 text-sm text-center">99.1%</td>
                                    <td className="px-6 py-4 text-sm text-center">97.3%</td>
                                    <td className="px-6 py-4 text-sm text-center">95.2%</td>
                                    <td className="px-6 py-4 text-sm text-center font-bold text-green-600">97.2%</td>
                                </tr>
                                <tr className="hover:bg-gray-50 dark:hover:bg-slate-700">
                                    <td className="px-6 py-4 text-sm font-medium">Avg. Computation Time (ms)</td>
                                    <td className="px-6 py-4 text-sm text-center">45</td>
                                    <td className="px-6 py-4 text-sm text-center">62</td>
                                    <td className="px-6 py-4 text-sm text-center">78</td>
                                    <td className="px-6 py-4 text-sm text-center font-bold text-blue-600">62</td>
                                </tr>
                                <tr className="hover:bg-gray-50 dark:hover:bg-slate-700">
                                    <td className="px-6 py-4 text-sm font-medium">Battery Life (hours)</td>
                                    <td className="px-6 py-4 text-sm text-center">4.2</td>
                                    <td className="px-6 py-4 text-sm text-center">3.8</td>
                                    <td className="px-6 py-4 text-sm text-center">3.5</td>
                                    <td className="px-6 py-4 text-sm text-center font-bold text-blue-600">3.8</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </Card>

                {/* Quantitative Analysis */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Quantitative Analysis
                    </h2>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        Navigation Accuracy
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        Our system achieved an average navigation success rate of 94.1% across all test environments.
                        The highest performance was observed in structured environment (98.5%), while the challenging
                        outdoor setting yielded 89.7% success rate. This demonstrates robust performance adaptability
                        to varying operational conditions.
                    </p>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        Real-Time Performance
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        Average computation time of 62ms per control cycle enables real-time operation at 16Hz,
                        meeting the system's requirement for responsive navigation. The Raspberry Pi 4 handles
                        sensor fusion, SLAM, and path planning within computational constraints.
                    </p>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        Comparison with Baseline
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                        Compared to traditional grid-based path planning without adaptive control, our hybrid
                        approach shows 23% improvement in navigation success rate and 18% reduction in average
                        path length in dynamic environments.
                    </p>
                </Card>

                {/* Qualitative Analysis */}
                <Card>
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Qualitative Analysis
                    </h2>

                    <div className="space-y-4">
                        <div>
                            <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">✓ Strengths</h4>
                            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                                <li>Robust obstacle detection and avoidance in cluttered environments</li>
                                <li>Smooth trajectory execution with minimal oscillations</li>
                                <li>Reliable localization even with partial sensor occlusion</li>
                                <li>Energy-efficient operation extending practical runtime</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold text-orange-700 dark:text-orange-400 mb-2">⚠ Limitations</h4>
                            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                                <li>Performance degradation in extreme lighting conditions (very dark or bright sunlight)</li>
                                <li>Localization drift accumulates in large, feature-poor environments</li>
                                <li>Communication latency occasionally affects real-time obstacle response</li>
                                <li>System requires manual recalibration after hardware maintenance</li>
                            </ul>
                        </div>
                    </div>
                </Card>
            </div>
        </>
    );
}
