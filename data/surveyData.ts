// Survey data and analysis
export const surveyObjective = {
    title: "HRI User Perception and Persona Effect",
    description: "This study investigates user perceptions of 'naturalness', emotional resonance, and safety in an edge-cloud companion robot.",
    methodology: "In-person interaction study where users engaged in conversational flows with Robox under varying latency models.",
    sampleSize: 45,
    duration: "4 weeks",
    responseRate: "100%"
};

// Demographics data
export const demographics = {
    ageDistribution: [
        { range: "18-24", count: 22 },
        { range: "25-34", count: 15 },
        { range: "35-44", count: 5 },
        { range: "45+", count: 3 }
    ],
    educationLevel: [
        { level: "Undergraduate", count: 28 },
        { level: "Master's", count: 12 },
        { level: "PhD", count: 3 },
        { level: "Faculty", count: 2 }
    ],
    background: [
        { field: "Engineering", count: 25 },
        { field: "Computer Science", count: 12 },
        { field: "Design", count: 5 },
        { field: "Other", count: 3 }
    ]
};

// Survey responses - Likert scale questions
export const responses = {
    safetyPerception: [
        { rating: "Very Safe", percentage: 48 },
        { rating: "Safe", percentage: 41 },
        { rating: "Neutral", percentage: 8 },
        { rating: "Unsafe", percentage: 2 },
        { rating: "Very Unsafe", percentage: 1 }
    ],
    usefulnessRating: [
        { rating: "Very Natural", percentage: 58 },
        { rating: "Natural", percentage: 32 },
        { rating: "Neutral", percentage: 8 },
        { rating: "Unnatural", percentage: 2 },
        { rating: "Very Unnatural", percentage: 0 }
    ],
    trustLevel: [
        { month: "Initial Interaction", score: 62 },
        { month: "After 10 Minutes", score: 81 },
        { month: "After Explanation of Cloud AI", score: 88 }
    ]
};

// Key insights from survey
export const insights = [
    {
        id: 1,
        title: "Latency Masking Success",
        description: "Users consistently rated the interaction as 'natural-feeling' despite typical cloud conversational delays (1.4s), thanks to the procedural 'thinking' eye animations.",
        impact: "High"
    },
    {
        id: 2,
        title: "Persona Effect",
        description: "Emotional resonance was achieved through the OLED body language, increasing the willingness of users to sustain long-term engagement.",
        impact: "High"
    },
    {
        id: 3,
        title: "Visual Gesture Confidence",
        description: "Respondents felt exceptionally safe knowing that their STOP hand gestures were processed locally and immediately halted the robot.",
        impact: "Medium"
    },
    {
        id: 4,
        title: "Linguistic and Cultural Alignment",
        description: "The integration of culturally mindful responses greatly improved the empathy scores assigned to the companion robot by local users.",
        impact: "Medium"
    }
];

// Application preferences
export const applicationPreferences = [
    { application: "Mental Health Co-pilot", preference: 88 },
    { application: "Education", preference: 85 },
    { application: "Home Assistance", preference: 74 },
    { application: "Entertainment", preference: 65 },
    { application: "Office Assistant", preference: 52 }
];
