import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";

export default function MethodologyPage() {
    return (
        <>
            <PageHeader
                title="Methodology"
                description="Detailed explanation of our system design, algorithms, and implementation approach"
            />

            <div className="section container-custom">
                {/* Hardware Architecture */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Hardware Architecture
                    </h2>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Dual-Board Computing Platform</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
                        <li><strong>AI Head (ESP32-S3 Sense):</strong> Processes video frames via TinyML models and records local audio.</li>
                        <li><strong>Body (ESP32-S3-Nano):</strong> Handles the 8MB PSRAM buffer for the ElevenLabs audio stream and locomotion.</li>
                        <li>Distributed processing design ensures smooth audio buffering while simultaneously tracking visual input without CPU blocking.</li>
                    </ul>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Sensors & Safety Array</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
                        <li><strong>VL53L0X (I2C):</strong> Time-of-Flight sensor serving as the primary &ldquo;Cliff Detector&rdquo; for absolute spatial safety over any desk texture.</li>
                        <li><strong>US-100 (UART):</strong> Ultrasonic sensor for obstacle detection, freeing up CPU cycles with UART protocol.</li>
                        <li><strong>TTP223B:</strong> Tactile feedback sensors integrated into the chassis for touch-reactive behaviors.</li>
                    </ul>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Locomotion & Expressivity</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                        <li>Dual N20 gear motors driven by the TB6612FNG H-bridge for physical movement.</li>
                        <li>I2C OLED Display (SSD1306) utilizing the FluxGarage library for procedural pupil generation and expressions.</li>
                        <li>Control is achieved via high-frequency PWM to manage torque effectively without wheel encoders.</li>
                    </ul>
                </Card>

                {/* Software Pipeline */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Software & Intelligence Pipeline
                    </h2>

                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        Unlike traditional loop-driven robotics, Robox leverages a <strong>Sense-Think-Act-Feel</strong> architecture optimized for the dual ESP32-S3 setup.
                    </p>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="p-4 border-l-4 border-blue-900 bg-blue-50 dark:bg-slate-700">
                            <h4 className="font-bold mb-2">1. Visual Edge Perception</h4>
                            <p className="text-sm">Edge Impulse FOMO 96x96 TinyML models handle real-time gesture recognition locally on the AI Head without cloud latency.</p>
                        </div>
                        <div className="p-4 border-l-4 border-cyan-600 bg-cyan-50 dark:bg-slate-700">
                            <h4 className="font-bold mb-2">2. Conversational Voice AI</h4>
                            <p className="text-sm">High-speed WebSocket streams connect the robot&apos;s microphone to ElevenLabs for natural, low-latency, and emotionally modulated speech synthesis.</p>
                        </div>
                        <div className="p-4 border-l-4 border-blue-900 bg-blue-50 dark:bg-slate-700">
                            <h4 className="font-bold mb-2">3. Procedural Expression</h4>
                            <p className="text-sm">The FluxGarage library enables procedurally generated smooth eye animations rather than static bitmaps, providing immediate micro-expressions to stimuli.</p>
                        </div>
                        <div className="p-4 border-l-4 border-cyan-600 bg-cyan-50 dark:bg-slate-700">
                            <h4 className="font-bold mb-2">4. Multimodal Fusion</h4>
                            <p className="text-sm">A custom byte-synchronization protocol merges the ElevenLabs cloud audio streams with fast, overriding local safety interrupts (like a stop hand gesture).</p>
                        </div>
                    </div>
                </Card>

                {/* Safety & Real-Time Algorithms */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Safety & Real-Time Algorithms
                    </h2>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        FreeRTOS Task Partitioning
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        To manage the &ldquo;Resource-Perception Paradox&rdquo;, we utilize FreeRTOS to dedicate primary cores to audio WebSockets, while safety tasks—such as UART US-100 range gathering and I2C VL53L0X cliff-edge detection—run asynchronously.
                    </p>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        Reflexive Object Avoidance & Cliff Overrides
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        If the VL53L0X detector registers a flight-time implying a cliff edge (the edge of the desk), an interrupt immediately halts the motor bridge, overriding whatever actions the cloud LLM/Conversational AI suggested, ensuring physical safety.
                    </p>
                </Card>
            </div>
        </>
    );
}
