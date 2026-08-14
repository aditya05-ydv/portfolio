import Section from "../components/section";

export default function AboutSection() {
    return (
        <Section title="About">
            <div className="text-sm/6.5">
                <p>
                    I'm Aditya Yadav, a <strong>full-stack developer</strong> currently pursuing my B.Tech in Computer Science at <strong>USICT, GGSIPU, Delhi</strong>. I recently completed my internship as a <strong>Full Stack Developer Intern at Synthera Robotics</strong>, where I architected an e-commerce platform with real-time appointment booking and payment integration.
                </p>
                <p className="mt-5">
                    I like solving real problems, not just building demos. My project <strong>SmartMess</strong> — a MERN stack platform I built for IPU hostel students — is actively used by <strong>700+ students</strong> for meal ratings, live polls, and admin management, powered by Socket.IO for real-time updates. On <strong>IPU Score</strong>, I engineered a proxy backend that parallel-fetches results across 8 semesters and matches <strong>3000+ subject codes</strong> to calculate accurate CGPA/SGPA, working around the university portal's data limitations.
                </p>
                <p className="mt-5">
                    Comfortable across the stack — <strong>React.js</strong>, <strong>Tailwind CSS</strong>, <strong>Node.js</strong>, <strong>Express.js</strong>, <strong>MongoDB</strong>, and <strong>MySQL</strong>. I care about clean architecture, performance, and shipping things people actually use.
                </p>
                <p className="mt-5">
                    Currently open to <strong>full-stack developer internship and job opportunities</strong> — always excited to bring ideas to production and learn from real-world engineering challenges.
                </p>
            </div>
        </Section>
    );
}