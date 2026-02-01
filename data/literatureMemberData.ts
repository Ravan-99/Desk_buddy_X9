export interface LiteraturePaper {
    id: number;
    title: string;
    authors: string;
    year: string;
    publication: string;
    summary: string;
    keyFindings: string;
    relevance: string;
}

export const member1Papers: LiteraturePaper[] = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: `Research on Autonomous Navigation Systems - Paper ${i + 1}`,
    authors: "Smith, J., Doe, A. & Johnson, B.",
    year: "2024",
    publication: "IEEE Transactions on Robotics",
    summary: "This paper explores advanced algorithms for autonomous navigation in unstructured environments, focusing on real-time obstacle avoidance and path planning efficiency.",
    keyFindings: "The proposed algorithm improves pathing efficiency by 15% compared to A* in dynamic environments.",
    relevance: "Directly applicable to our local navigation stack implementation."
}));

export const member2Papers: LiteraturePaper[] = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: `Machine Learning in Robotics Perception - Paper ${i + 1}`,
    authors: "Williams, R. & Brown, K.",
    year: "2023",
    publication: "International Conference on Computer Vision",
    summary: "A deep learning approach to object detection and classification for mobile robots using varied sensor data.",
    keyFindings: "YOLOv8 based models showed 98% accuracy in identified key obstacles relevant to warehouse settings.",
    relevance: "Crucial for our vision-based object detection module."
}));

export const member3Papers: LiteraturePaper[] = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: `Control Systems for Mobile Robots - Paper ${i + 1}`,
    authors: "Davis, M., Wilson, E. & Moore, T.",
    year: "2023",
    publication: "Journal of Field Robotics",
    summary: "Investigation into PID and MPC control strategies for differential drive robots on uneven terrain.",
    keyFindings: "MPC provides superior stability but requires significantly higher computational resources.",
    relevance: "Informs our choice of low-level motor control algorithms."
}));

export const member4Papers: LiteraturePaper[] = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: `Human-Robot Interaction Studies - Paper ${i + 1}`,
    authors: "Taylor, S. & Anderson, P.",
    year: "2024",
    publication: "ACM Transactions on HRI",
    summary: "A study on social navigation nuances and human acceptance of autonomous delivery robots in public spaces.",
    keyFindings: "Smooth velocity profiles and signaling intent significantly increase user trust.",
    relevance: "Helps design our robot's behavior in crowded areas."
}));
