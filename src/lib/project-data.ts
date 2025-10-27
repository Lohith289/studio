
export type ProjectMember = {
    id: number;
    name: string;
    avatar: string;
};

export type ChatMessage = {
    id: number;
    senderId: number;
    senderName: string;
    senderAvatar: string;
    message: string;
    timestamp: string;
}

export type ProjectIdea = {
    id: number;
    title: string;
    description: string;
    skills: string;
    ownerId: number;
    members: ProjectMember[];
    chat: ChatMessage[];
};

// Assume current user for demo purposes
export const CURRENT_USER_ID = 1;
export const CURRENT_USER_NAME = "You";
export const CURRENT_USER_AVATAR = "https://picsum.photos/seed/user1/40/40";

export const sampleIdeas: ProjectIdea[] = [
    {
        id: 1,
        title: "Campus Sustainability App",
        description: "An app to track recycling, energy consumption, and promote sustainable habits on campus.",
        skills: "React Native, Firebase, Python",
        ownerId: 1,
        members: [
            { id: 1, name: "You", avatar: "https://picsum.photos/seed/user1/40/40" },
            { id: 2, name: "Jane Doe", avatar: "https://picsum.photos/seed/user2/40/40" },
        ],
        chat: [
            { id: 1, senderId: 2, senderName: "Jane Doe", senderAvatar: "https://picsum.photos/seed/user2/40/40", message: "Hey! Great idea. I've got some experience with Firebase.", timestamp: "10:30 AM" },
            { id: 2, senderId: 1, senderName: "You", senderAvatar: "https://picsum.photos/seed/user1/40/40", message: "Awesome! Welcome aboard. We can start by outlining the main features.", timestamp: "10:32 AM" },
        ]
    },
    {
        id: 2,
        title: "AI-Powered Tutor Bot",
        description: "A chatbot that provides students with instant help for common subjects like Math and Physics.",
        skills: "Genkit, Next.js, Vercel AI SDK",
        ownerId: 2,
        members: [
            { id: 2, name: "Jane Doe", avatar: "https://picsum.photos/seed/user2/40/40" },
            { id: 3, name: "John Smith", avatar: "https://picsum.photos/seed/user3/40/40" }
        ],
        chat: [],
    },
    {
        id: 3,
        title: "Smart Lost & Found",
        description: "A system using Bluetooth trackers and a web app to help students find lost items.",
        skills: "Next.js, Bluetooth API, Firestore",
        ownerId: 1,
        members: [
             { id: 1, name: "You", avatar: "https://picsum.photos/seed/user1/40/40" },
        ],
        chat: [],
    }
];
