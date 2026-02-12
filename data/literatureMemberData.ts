export interface LiteraturePaper {
    id: number;
    title: string;
    authors: string;
    year: string;
    journal: string;
    doi: string;
    summary: string;
    keyFindings: string[];
    relevance: string;
}

export const member1Papers: LiteraturePaper[] = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: `Research on Autonomous Navigation Systems - Paper ${i + 1}`,
    authors: "Smith, J., Doe, A. & Johnson, B.",
    year: "2024",
    journal: "IEEE Transactions on Robotics",
    doi: `10.1109/TRO.2024.${1000 + i}`,
    summary: "This paper explores advanced algorithms for autonomous navigation in unstructured environments, focusing on real-time obstacle avoidance and path planning efficiency. It proposes a novel sensor fusion approach that significantly reduces localization error in GPS-denied areas.",
    keyFindings: [
        "Pathing efficiency improved by 15% compared to A*",
        "Reduced localization error by 20% in indoor environments",
        "Real-time capable on low-power ARM processors"
    ],
    relevance: "High - Directly applicable to our local navigation stack implementation."
}));

export const member2Papers: LiteraturePaper[] = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: `Machine Learning in Robotics Perception - Paper ${i + 1}`,
    authors: "Williams, R. & Brown, K.",
    year: "2023",
    journal: "International Conference on Computer Vision",
    doi: `10.1109/ICCV.2023.${2000 + i}`,
    summary: "A deep learning approach to object detection and classification for mobile robots using varied sensor data. The research focuses on the robustness of perception systems under varying lighting conditions.",
    keyFindings: [
        "YOLOv8 based models showed 98% accuracy",
        "Inference time reduced to 12ms",
        "Robust against extreme lighting variations"
    ],
    relevance: "High - Crucial for our vision-based object detection module."
}));

export const member3Papers: LiteraturePaper[] = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: `Control Systems for Mobile Robots - Paper ${i + 1}`,
    authors: "Davis, M., Wilson, E. & Moore, T.",
    year: "2023",
    journal: "Journal of Field Robotics",
    doi: `10.1002/rob.${3000 + i}`,
    summary: "Investigation into PID and MPC control strategies for differential drive robots on uneven terrain. The study compares the energy efficiency and tracking performance of different controllers.",
    keyFindings: [
        "MPC provides superior stability but high compute cost",
        "PID remains effective for simple navigation tasks",
        "Hybrid controllers offer the best balance for field use"
    ],
    relevance: "Medium - Informs our choice of low-level motor control algorithms."
}));

export const member4Papers: LiteraturePaper[] = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: `Human-Robot Interaction Studies - Paper ${i + 1}`,
    authors: "Taylor, S. & Anderson, P.",
    year: "2024",
    journal: "ACM Transactions on HRI",
    doi: `10.1145/hri.${4000 + i}`,
    summary: "A study on social navigation nuances and human acceptance of autonomous delivery robots in public spaces. It identifies key behavioral patterns that foster trust between humans and robots.",
    keyFindings: [
        "Smooth velocity profiles increase user trust",
        "Visual signaling of intent reduces human collision risk",
        "Cultural factors significantly influence robot acceptance"
    ],
    relevance: "High - Helps design our robot's behavior in crowded areas."
}));

export const member5Papers: LiteraturePaper[] = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: `Visual SLAM and Depth Perception - Paper ${i + 1}`,
    authors: "Miller, T. & Lee, S.",
    year: "2024",
    journal: "Journal of Robotics Research",
    doi: `10.1177/JRR.2024.${5000 + i}`,
    summary: "A comprehensive study on monocular and stereo visual SLAM techniques. The paper evaluates the performance of different feature extraction methods in sparse environments.",
    keyFindings: [
        "ORB-SLAM3 remains highly robust in static scenes",
        "Deep depth estimation improves mapping in low-texture areas",
        "Latency reduced by 30% through selective keyframe optimization"
    ],
    relevance: "High - Direct foundation for Epon's work on robotic vision."
}));
