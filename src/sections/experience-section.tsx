import Section from "../components/section";

export default function ExperienceSection() {
    const experience = [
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

