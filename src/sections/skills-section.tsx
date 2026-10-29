import Section from "../components/section";

export default function SkillsSection() {
    const skills = [
        "C++",
        "JavaScript",
        "TypeScript",
        "Python",
        "SQL",
        "React.js",
        "Vite",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Responsive Design",
        "Node.js",
        "Express.js",
        "Rest APIs",
        "Socket.IO",
        "JWT  Authentication",
        "Mongoose",
        "Cheerio",
        "MongoDB",
        "MongoDB Atlas",
        " MySQL",
        "Git",
        "GitHub",
        "Cloudinary",
        "Vercel",
        "Render",
        "GitHub Copilot",
        "ChatGPT",
        "Claude",
        " Prompt Engineering",
        "Web Scraping",
        "Real-time Apps (WebSockets)",
        "Role-Based Access Control",
        "UI/UX Implementation",

    ];

    return (
        <Section title="Skills">
            <div className="flex flex-wrap gap-4">
                {skills.map((skill) => (
                    <p key={skill} className="border cursor-default border-gray-300 hover:bg-gray-100/70 text-gray-600 text-[13px] rounded-full px-5 py-1.5">
                        {skill}
                    </p>
                ))}
            </div>
        </Section>
    );
}