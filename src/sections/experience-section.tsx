import Section from "../components/section";

export default function ExperienceSection() {
    const experience = [
        {
            title: "Full Stack Developer Intern",
            company: "Synthera Robotics Private Limited",
            location: "Delhi (Hybrid)",
            start: "Jun 2026",
            end: "Aug 2026",
            description: [
                "Architected a full-stack e-commerce platform featuring product catalog with pricing, real-time appointment/slot booking, and Razorpay payment integration.",
                "Independently designed and shipped the company's 6+ page landing site from Figma designs, serving as the live public-facing site while the full-stack product remained in development.",
            ],
        },
        {
            title: "Full-Stack Developer (MERN)",
            company: " Mittal Alliance",
            location: "Remote",
            start: " 2nd july 2025 ",
            end: "13th August 2025",
            description: [
                "Contributed to a full-stack web application by building responsive React interfaces and integrating backend APIs with secure login and authorization.",
                "Focused on clean architecture, performance optimization, and seamless user experience across devices.",
            ],
        },
     
    ];

    return (
        <Section title="Experience">
            <div className="space-y-6">
                {experience.map((experience) => (
                    <div key={experience.title} className="w-full border border-gray-200 p-6 rounded-xl">
                        <div className="flex flex-col md:flex-row items-start gap-3 md:items-center justify-between w-full text-gray-500">
                            <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
                                
                                <div>
                                    <h3 className="text-base font-medium text-gray-800">
                                        {experience.title}
                                    </h3>
                                    <div>{experience.company}</div>
                                </div>
                            </div>
                            <div>{experience.start} - {experience.end}</div>
                          </div>
                         <ul className="list-disc px-5 mt-6 text-gray-500 space-y-2">
                            {experience.description.map((description) => (
                                <li key={description}>{description}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Section>
    );
}