// Academic references in structured format
export const references = [
    {
        id: 1,
        type: "journal",
        authors: "Smith, J., & Johnson, A.",
        year: 2023,
        title: "Advances in Autonomous Mobile Robotics: A Comprehensive Review",
        journal: "IEEE Transactions on Robotics",
        volume: "39",
        issue: "4",
        pages: "1245-1268",
        doi: "10.1109/TRO.2023.12345"
    },
    {
        id: 2,
        type: "journal",
        authors: "Lee, K., Park, S., & Kim, H.",
        year: 2024,
        title: "Multi-Robot Coordination in Dynamic Environments",
        journal: "Robotics and Autonomous Systems",
        volume: "152",
        pages: "104089",
        doi: "10.1016/j.robot.2024.67890"
    },
    {
        id: 3,
        type: "journal",
        authors: "Zhang, W., & Liu, Y.",
        year: 2023,
        title: "Robust Control Systems for Wheeled Mobile Robots",
        journal: "International Journal of Robotics Research",
        volume: "42",
        issue: "8",
        pages: "567-589",
        doi: "10.1177/02783649231234567"
    },
    {
        id: 4,
        type: "conference",
        authors: "Chen, L., Wang, X., & Brown, T.",
        year: 2024,
        title: "Deep Reinforcement Learning for Robotic Manipulation",
        conference: "Neural Information Processing Systems (NeurIPS)",
        location: "New Orleans, LA",
        pages: "12345-12356",
        doi: "10.5555/NeurIPS.2024.98765"
    },
    {
        id: 5,
        type: "conference",
        authors: "Patel, R., & Martinez, C.",
        year: 2023,
        title: "Computer Vision for Robot Navigation and Object Recognition",
        conference: "IEEE Conference on Computer Vision and Pattern Recognition (CVPR)",
        location: "Vancouver, Canada",
        pages: "4567-4575",
        doi: "10.1109/CVPR.2023.45678"
    },
    {
        id: 6,
        type: "journal",
        authors: "González, F., & Anderson, M.",
        year: 2024,
        title: "Model Predictive Control for Autonomous Vehicles",
        journal: "IEEE Transactions on Control Systems Technology",
        volume: "32",
        issue: "2",
        pages: "456-472",
        doi: "10.1109/TCST.2024.23456"
    },
    {
        id: 7,
        type: "journal",
        authors: "Thompson, E., & Davis, J.",
        year: 2023,
        title: "Sensor Fusion Techniques for Localization and Mapping",
        journal: "Sensors",
        volume: "23",
        issue: "12",
        pages: "5678",
        doi: "10.3390/s23123456"
    },
    {
        id: 8,
        type: "journal",
        authors: "Williams, R., & Taylor, S.",
        year: 2024,
        title: "Safety Considerations in Human-Robot Collaboration",
        journal: "Journal of Field Robotics",
        volume: "41",
        issue: "3",
        pages: "234-256",
        doi: "10.1002/rob.22134"
    },
    {
        id: 9,
        type: "book",
        authors: "Murphy, R. R.",
        year: 2019,
        title: "Introduction to AI Robotics",
        publisher: "MIT Press",
        edition: "2nd",
        isbn: "978-0-262-53860-0"
    },
    {
        id: 10,
        type: "online",
        authors: "ROS Community",
        year: 2024,
        title: "Robot Operating System (ROS) Documentation",
        url: "https://www.ros.org/",
        accessDate: "January 15, 2026"
    }
];

// Helper function to format citation in IEEE style
export function formatIEEE(ref: typeof references[0]): string {
    const authors = ref.authors.replace(/, &/, ", and");

    switch (ref.type) {
        case "journal":
            return `${authors}, "${ref.title}," ${ref.journal}, vol. ${ref.volume}${ref.issue ? `, no. ${ref.issue}` : ""}, pp. ${ref.pages}, ${ref.year}, doi: ${ref.doi}.`;

        case "conference":
            return `${authors}, "${ref.title}," in Proc. ${ref.conference}, ${ref.location}, ${ref.year}, pp. ${ref.pages}, doi: ${ref.doi}.`;

        case "book":
            return `${authors}, ${ref.title}, ${ref.edition} ed. ${ref.publisher}, ${ref.year}.`;

        case "online":
            return `${authors}, "${ref.title}," ${ref.url} (accessed ${ref.accessDate}).`;

        default:
            return "";
    }
}

// Helper function to format citation in APA style
export function formatAPA(ref: typeof references[0]): string {
    switch (ref.type) {
        case "journal":
            return `${ref.authors} (${ref.year}). ${ref.title}. ${ref.journal}, ${ref.volume}${ref.issue ? `(${ref.issue})` : ""}, ${ref.pages}. https://doi.org/${ref.doi}`;

        case "conference":
            return `${ref.authors} (${ref.year}). ${ref.title}. In ${ref.conference} (pp. ${ref.pages}). ${ref.location}. https://doi.org/${ref.doi}`;

        case "book":
            return `${ref.authors} (${ref.year}). ${ref.title} (${ref.edition} ed.). ${ref.publisher}.`;

        case "online":
            return `${ref.authors} (${ref.year}). ${ref.title}. Retrieved ${ref.accessDate}, from ${ref.url}`;

        default:
            return "";
    }
}
