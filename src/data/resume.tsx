import { Icons } from "@/components/icons";

export const DATA = {
    name: "Arpit Gupta",
    initials: "AG",
    url: "https://arpitgupta09.vercel.app",
    location: "India",
    locationLink: "https://www.google.com/maps/place/India",
    description:
        "Software Engineer. I love building things and helping people.",
    summary:
        "I am a software engineer with a passion for building scalable and efficient systems. I have experience in building web applications, mobile apps, and backend systems.",
    avatarUrl: "/me.png",
    skills: [
        "React",
        "Next.js",
        "Typescript",
        "Node.js",
        "Python",
        "Go",
        "Postgres",
        "Docker",
        "Kubernetes",
        "Java",
        "C++",
    ],
    navbar: [
        { href: "/", icon: Icons.Home, label: "Home" },
        { href: "/blog", icon: Icons.NotebookPen, label: "Blog" },
    ],
    contact: {
        email: "hello@example.com",
        tel: "+123456789",
        social: {
            GitHub: {
                name: "GitHub",
                url: "https://github.com/iam-arpitgupta",
                icon: Icons.github,
                navbar: true,
            },
            LinkedIn: {
                name: "LinkedIn",
                url: "https://linkedin.com/in/iam-arpitgupta",
                icon: Icons.linkedin,
                navbar: true,
            },
            X: {
                name: "X",
                url: "https://x.com/iam_arpitgupta",
                icon: Icons.twitter,
                navbar: true,
            },
            email: {
                name: "Send Email",
                url: "#",
                icon: Icons.email,
                navbar: false,
            },
        },
    },
    work: [],
    education: [],
    projects: [],
} as const;
