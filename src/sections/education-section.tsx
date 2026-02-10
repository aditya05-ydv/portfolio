import Section from "../components/section";

export default function EducationSection() {
    return (
        <Section title="Education">
            <div className="w-full border border-gray-200 p-6 rounded-xl">
                <div className="flex flex-col md:flex-row items-start gap-3 md:items-center justify-between w-full text-gray-500">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
                       
                        <div>
                            <h3 className="text-base font-medium text-gray-800">
                                B.Tech in Computer Science & Engineering
                            </h3>
                            <div>University School of Information, Communication & Engineering (GGSIPU),Delhi</div>
                        </div>
                    </div>
                    <div>aug 2023-May 2027</div>
                </div>
                <p className="mt-6 text-gray-500">A significant part of the education involves practical experience through labs and projects, which are designed to enhance problem-solving skills</p>
            </div>
        </Section>
    );
}