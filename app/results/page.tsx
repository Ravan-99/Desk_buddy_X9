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
                        We conducted comprehensive testing to evaluate our distributed edge-cloud architecture, focusing on the &ldquo;Resource-Perception Paradox&rdquo; and user perception in desk-based environments:
                    </p>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-4 bg-blue-50 dark:bg-slate-700 rounded-lg">
                            <h4 className="font-bold text-blue-900 dark:text-cyan-400 mb-2">Edge Vision Testing</h4>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                96x96 FOMO model deployed on ESP32-S3 across varied lighting conditions to evaluate real-time gesture recognition locally.
                            </p>
                        </div>
                        <div className="p-4 bg-cyan-50 dark:bg-slate-700 rounded-lg">
                            <h4 className="font-bold text-cyan-600 dark:text-cyan-400 mb-2">Cloud Audio Testing</h4>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                WebSocket streaming latency measured between local microphone input and received ElevenLabs synthesized speech on standard networks.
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
                                    <th className="px-6 py-3 text-center text-sm font-semibold">Measured Value</th>
                                    <th className="px-6 py-3 text-center text-sm font-semibold">Threshold / Baseline</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                                <tr className="hover:bg-gray-50 dark:hover:bg-slate-700">
                                    <td className="px-6 py-4 text-sm font-medium">Gesture Recognition Accuracy (FOMO)</td>
                                    <td className="px-6 py-4 text-sm text-center font-bold text-green-600">92.0%</td>
                                    <td className="px-6 py-4 text-sm text-center">85.0% (Target)</td>
                                </tr>
                                <tr className="hover:bg-gray-50 dark:hover:bg-slate-700">
                                    <td className="px-6 py-4 text-sm font-medium">Conversational End-to-End Latency</td>
                                    <td className="px-6 py-4 text-sm text-center font-bold text-green-600">&lt; 1.4s</td>
                                    <td className="px-6 py-4 text-sm text-center">2.0s - 3.0s (Typical Cloud)</td>
                                </tr>
                                <tr className="hover:bg-gray-50 dark:hover:bg-slate-700">
                                    <td className="px-6 py-4 text-sm font-medium">Procedural Animation Memory Usage</td>
                                    <td className="px-6 py-4 text-sm text-center font-bold text-blue-600">Minor Footprint</td>
                                    <td className="px-6 py-4 text-sm text-center">High (Traditional Bitmap Swapping)</td>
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
                        Perception and Response Accuracy
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        Our Edge Impulse FOMO vision model consistently achieved a gesture recognition accuracy of 92%, successfully detecting specific actions necessary for human-robot interaction within immediate conversational ranges without suffering from bandwidth constraints. 
                    </p>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        Conversational Streaming Efficacy
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        By bypassing a local heavy NLP layer and directly routing microphone audio to ElevenLabs via WebSockets, the total turnaround time from utterance end to robot response initiation hovered reliably under 1.4 seconds. 
                    </p>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        Comparison with Baseline
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                        Compared to entirely cloud-dependent systems which suffer from catastrophic failure in local safety situations, or purely edge-bound systems that cannot sustain natural conversation, our hybrid partitioned approach achieves superior safety and &ldquo;Persona Effect&rdquo; realism.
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
                                <li><strong>Masking Latency:</strong> Procedural eye movements and &ldquo;thinking&rdquo; animations successfully mask the 1.4s cloud latency, making interaction feel instantaneous and natural.</li>
                                <li><strong>Hardware Autonomy:</strong> The VL53L0X Time-of-Flight sensor securely circumvents issues caused by different desk materials (glossy/black), preventing falls.</li>
                                <li><strong>Edge Privacy:</strong> Processing visual gesture data completely locally limits unnecessary video streaming, promoting higher data privacy.</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold text-orange-700 dark:text-orange-400 mb-2">⚠ Limitations</h4>
                            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                                <li><strong>Lighting Sensitivity:</strong> The raw visual perception degrades somewhat in extreme backlit conditions (sunlight streaming behind the user).</li>
                                <li><strong>Lack of Spatial Memory:</strong> Currently, the safety mechanisms are reactive instead of utilizing full Simultaneous Localization and Mapping (SLAM).</li>
                            </ul>
                        </div>
                    </div>
                </Card>
            </div>
        </>
    );
}
