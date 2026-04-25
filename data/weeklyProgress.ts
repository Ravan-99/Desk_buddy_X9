// Weekly progress tracking data for the Robox project
export const weeklyProgress = [
    {
        week: 1,
        status: "We have covered team formation and domain selection.",
        tasksDone: [
            "Formally established the 5-member Robox development team.",
            "Appointed Leader 1 and Leader 2 to manage project timelines and deliverables.",
            "Assigned specific individual responsibilities: Software Lead, Hardware Lead, Writing/Documentation Lead, Component Purchasing, and Assembly Lead.",
            "Selected and finalized the official project domain: Micro-robotics + Soft-robotics, with a specific application focus on Social Robots in Education.",
        ],
    },
    {
        week: 2,
        status: "We have covered initial research and website deployment.",
        tasksDone: [
            "Deployed the initial version of the team's academic website for weekly faculty presentations.",
            "Conducted initial academic database research.",
            "Each of the 5 team members successfully searched, filtered, and selected 3 highly relevant research papers (15 total) from the IEEE Xplore database regarding Social and Educational Robotics.",
        ],
    },
    {
        week: 3,
        status: "We have covered the Literature Review and Component Sourcing.",
        tasksDone: [
            "Executed a deep-dive Literature Review; each member analyzed and summarized 10 papers from Google Scholar (cited between 2023–2026), totaling 50 papers.",
            "Synthesized this massive research block into a final project summary focusing on natural language processing and interactive storytelling.",
            "Drafted the official Bill of Materials (BOM) including detailed figures and pricing for the ESP32-S3 microcontroller, TB6612FNG motor driver, and VL53L0X TOF sensors.",
        ],
    },
    {
        week: 4,
        status: "We have covered Mathematical Modeling and AI System Planning.",
        tasksDone: [
            "Solved complex first-order linear and exact differential equations to accurately model the motor system's physical responses and differential drive kinematics.",
            "Designed the dual-board system architecture for \"Robox.\"",
            "Mapped out the firmware requirements for local Edge AI models, specifically targeting object detection capabilities on the ESP32-S3.",
        ],
    },
    {
        week: 5,
        status: "We have covered Advanced Sensor Planning and Voice Interaction Logic.",
        tasksDone: [
            "Held technical discussions on integrating the US-100 ultrasonic sensor to provide robust, long-range obstacle avoidance to complement the short-range TOF sensors.",
            "Planned the software architecture for Voice Integration, outlining the logic for custom wake words and interactive audio responses to be implemented in the coming weeks.",
        ],
    },
    {
        week: 6,
        status: "We have covered Software Development and Safety Protocols.",
        tasksDone: [
            "Developed a custom Bluetooth LE (BLE) controller application via MIT App Inventor using stable global variable arrays for reliable device connection.",
            "Designed and programmed an \"Emergency Rescue\" protocol using VL53L0X TOF sensors to detect table edges (cliffs) and prevent physical hardware damage.",
        ],
    },
    {
        week: 7,
        status: "We have covered Motor Logic Refinement and PWM Control.",
        tasksDone: [
            "Programmed the TB6612FNG motor driver logic.",
            "Refined the PWM signals to ensure \"clean and linear\" forward, backward, and point-turn motions, compensating for any physical motor discrepancies.",
        ],
    },
    {
        week: 8,
        status: "We have covered Hardware Assembly and Body Construction.",
        tasksDone: [
            "Finalized the physical body hardware build.",
            "Completed the complex wiring of the ESP32-S3 Nano, motor drivers, and power distribution systems.",
            "Conducted successful field tests for high-precision drive stability and cliff-recovery timing.",
            "Prepared the physical chassis to receive the upcoming US-100 and voice module integrations.",
        ],
    },
    {
        week: 9,
        status: "We have covered ElevenLabs Cloud Integration and Visual AI.",
        tasksDone: [
            "Trained and deployed the Edge Impulse FOMO 96x96 model for rapid gesture recognition entirely on the edge device.",
            "Established the dual-board WebSocket streaming connection to ElevenLabs APIs for high-fidelity, conversational audio returns.",
            "Integrated the FluxGarage procedural OLED animations to synchronize with interaction timings, masking cloud latency effectively.",
        ],
    },
    {
        week: 10,
        status: "We have covered Final User Testing and Manuscript Submission.",
        isCurrent: true,
        tasksDone: [
            "Conducted robust Human-Robot Interaction (HRI) perception studies across demographic cohorts to test the 'Persona Effect'.",
            "Synthesized latency metrics and quantitative findings into the final project documentation.",
            "Drafted and formatted the complete research manuscript for IEEE and Springer publication standards.",
            "Deployed the final showcase website containing experimental metrics and downloadable paper formats.",
        ],
    },
];
