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

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Computing Platform</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
                        <li>Raspberry Pi 4 (4GB RAM) - Main processing unit running ROS</li>
                        <li>Arduino Mega 2560 - Low-level motor control and sensor interfacing</li>
                        <li>Power management system with 12V LiPo battery (5000mAh)</li>
                    </ul>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Sensors</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
                        <li>RPLiDAR A1 - 360° laser range finder for obstacle detection and mapping</li>
                        <li>Intel RealSense D435i - RGB-D camera for depth perception and visual odometry</li>
                        <li>MPU6050 IMU - 6-axis gyroscope and accelerometer for orientation tracking</li>
                        <li>HC-SR04 Ultrasonic sensors (×4) - Supplementary obstacle detection</li>
                    </ul>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Actuation</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                        <li>Differential drive system with two DC motors (12V, 200 RPM)</li>
                        <li>Incremental rotary encoders for odometry feedback</li>
                        <li>Motor driver module (L298N) for bidirectional speed control</li>
                    </ul>
                </Card>

                {/* Software Pipeline */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Software Pipeline
                    </h2>

                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        Our software architecture is built on ROS (Robot Operating System) Noetic, providing
                        modular, distributed processing capabilities. The pipeline consists of several interconnected nodes:
                    </p>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="p-4 border-l-4 border-blue-900 bg-blue-50 dark:bg-slate-700">
                            <h4 className="font-bold mb-2">Perception Module</h4>
                            <p className="text-sm">Processes LiDAR, camera, and IMU data for environmental understanding</p>
                        </div>
                        <div className="p-4 border-l-4 border-cyan-600 bg-cyan-50 dark:bg-slate-700">
                            <h4 className="font-bold mb-2">Localization & Mapping</h4>
                            <p className="text-sm">SLAM implementation using <code>gmapping</code> or <code>slam_toolbox</code></p>
                        </div>
                        <div className="p-4 border-l-4 border-blue-900 bg-blue-50 dark:bg-slate-700">
                            <h4 className="font-bold mb-2">Navigation Stack</h4>
                            <p className="text-sm">Path planning with <code>move_base</code>, costmap generation, and trajectory execution</p>
                        </div>
                        <div className="p-4 border-l-4 border-cyan-600 bg-cyan-50 dark:bg-slate-700">
                            <h4 className="font-bold mb-2">Control Interface</h4>
                            <p className="text-sm">Low-level motor control via serial communication with Arduino</p>
                        </div>
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                        All nodes communicate via ROS topics and services, enabling real-time data exchange and modular development.
                    </p>
                </Card>

                {/* Control Algorithms */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Control Algorithms
                    </h2>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        1. Path Planning - A* Algorithm
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        We employ the A* search algorithm for global path planning on the occupancy grid map.
                        The heuristic function combines Euclidean distance with obstacle proximity weighting,
                        ensuring both optimality and safety in path selection.
                    </p>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        2. Local Planning - Dynamic Window Approach (DWA)
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        For real-time obstacle avoidance, we use DWA which simulates multiple velocity trajectories
                        within the robot's dynamic constraints and selects the optimal trajectory based on clearance,
                        goal alignment, and velocity objectives.
                    </p>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        3. Motor Control - PID Controller
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                        Wheel velocity is regulated using PID control with encoder feedback. Tuned parameters
                        (Kp=2.5, Ki=0.1, Kd=0.05) ensure smooth velocity tracking and minimize steady-state error.
                    </p>
                </Card>

                {/* AI/ML Integration */}
                <Card>
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        AI/ML Integration
                    </h2>

                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        Machine learning enhances our system's intelligence in two key areas:
                    </p>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        Object Detection & Recognition
                    </h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
                        <li>YOLOv8-nano model for real-time object detection from camera feed</li>
                        <li>Trained on custom dataset with 15 object classes relevant to our operational environment</li>
                        <li>Achieves 85% mAP at 30 FPS on Raspberry Pi 4 with TensorFlow Lite optimization</li>
                    </ul>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        Behavioral Learning (Future Work)
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                        We plan to implement reinforcement learning for adaptive navigation strategies, allowing
                        the robot to learn from experience and optimize its behavior in complex scenarios.
                    </p>
                </Card>
            </div>
        </>
    );
}
