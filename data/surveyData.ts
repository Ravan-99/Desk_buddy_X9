// Survey data and analysis
export const surveyObjective = {
    title: "User Perception and Requirements for Autonomous Robotic Systems",
    description: "This survey investigates user expectations, concerns, and requirements for autonomous robotic systems in various application domains.",
    methodology: "Online questionnaire distributed to university students and faculty across engineering, computer science, and related disciplines.",
    sampleSize: 150,
    duration: "2 weeks",
    responseRate: "68%"
};

// Demographics data
export const demographics = {
    ageDistribution: [
        { range: "18-24", count: 65 },
        { range: "25-34", count: 52 },
        { range: "35-44", count: 23 },
        { range: "45+", count: 10 }
    ],
    educationLevel: [
        { level: "Undergraduate", count: 78 },
        { level: "Master's", count: 52 },
        { level: "PhD", count: 15 },
        { level: "Faculty", count: 5 }
    ],
    background: [
        { field: "Computer Science", count: 55 },
        { field: "Engineering", count: 62 },
        { field: "Natural Sciences", count: 18 },
        { field: "Other", count: 15 }
    ]
};

// Survey responses - Likert scale questions
export const responses = {
    safetyPerception: [
        { rating: "Very Safe", percentage: 12 },
        { rating: "Safe", percentage: 38 },
        { rating: "Neutral", percentage: 32 },
        { rating: "Unsafe", percentage: 15 },
        { rating: "Very Unsafe", percentage: 3 }
    ],
    usefulnessRating: [
        { rating: "Very Useful", percentage: 45 },
        { rating: "Useful", percentage: 38 },
        { rating: "Neutral", percentage: 12 },
        { rating: "Not Useful", percentage: 4 },
        { rating: "Not at all Useful", percentage: 1 }
    ],
    trustLevel: [
        { month: "Initial", score: 52 },
        { month: "After Demo", score: 68 },
        { month: "After Explanation", score: 81 }
    ]
};

// Key insights from survey
export const insights = [
    {
        id: 1,
        title: "High Acceptance Among Younger Demographics",
        description: "83% of respondents aged 18-24 expressed positive attitudes toward autonomous robotics, compared to 62% overall.",
        impact: "High"
    },
    {
        id: 2,
        title: "Safety Concerns Remain Primary Barrier",
        description: "18% of respondents cited safety as their primary concern, particularly in human-robot collaboration scenarios.",
        impact: "High"
    },
    {
        id: 3,
        title: "Transparency Increases Trust",
        description: "Trust levels increased by 29% after explaining the robot's decision-making process, highlighting the importance of explainable AI.",
        impact: "Medium"
    },
    {
        id: 4,
        title: "Strong Support for Educational Applications",
        description: "92% of respondents supported the use of robotics in educational settings, particularly for STEM learning.",
        impact: "Medium"
    },
    {
        id: 5,
        title: "Performance Expectations Are High",
        description: "Users expect 95%+ reliability for autonomous systems before widespread adoption, indicating need for rigorous testing.",
        impact: "High"
    }
];

// Application preferences
export const applicationPreferences = [
    { application: "Education", preference: 92 },
    { application: "Manufacturing", preference: 85 },
    { application: "Healthcare", preference: 78 },
    { application: "Transportation", preference: 72 },
    { application: "Home Assistance", preference: 68 },
    { application: "Entertainment", preference: 55 }
];
