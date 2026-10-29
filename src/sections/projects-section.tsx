import Section from "../components/section";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProjectsSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    
    const projects = [
        {
             title: "mess management system",
            description: "Empowering GGSIPU hostelers with a transparent, real-time meal rating and feedback platform",
            image: "/assets/mess_me.png",
            link: "https://www.ipumess.me/",
        },
        {
             title: "dhadhor-ai",
            description: "Dhadhor-AI is an AI-powered platform for automated student viva assessments and feedback",
            image: "/assets/dha-ai.png",
            link: "https://dhadhor-ai-frontend.vercel.app/",
        },

        {
             title: "ipu result portal",
            description: "A fast, interactive portal for GGSIPU students to check results, calculate CGPA/SGPA, and visualize academic performance analytics.",
            image: "/assets/ipu_mess.png",
            link: "https://ipu-score-frontend.vercel.app/",
        },
        {
            title: "Chat App",
            description: "Chat in real time",
            image: "/assets/chat-app.png",
            link: "https://chat-ap-ppp.vercel.app/login",
        },
        {
            title: "3D Solar",
            description: "Increase or decrease planet speed",
            image: "/assets/3d-solar.png",
            link: "https://3d-solor.vercel.app/",
        },
        {
            title: "Tuition Website",
            description: "Online tuition platform",
            image: "/assets/tuiton.png",
            link: "https://tuition-website-wf9j.vercel.app/",
        },
        {
            title: "News API",
            description: "Stay updated with latest news",
            image: "/assets/news-api.png",
            link: "https://news-api-khaki-ten.vercel.app/",
        },
        {
            title: "Language Translator",
            description: "Translate text between languages",
            image: "/assets/laguage translate.png",
            link: "https://lang-converter.vercel.app/",
        },
        {
            title: "Calculator",
            description: "Simple calculator app",
            image: "/assets/calculator.png",
            link: "https://calculator-neon-eta-6tt5hbxh4e.vercel.app/",
        },
        {
            title: "Todo App",
            description: "Manage your tasks efficiently",
            image: "/assets/to-do-app.png",
            link: "https://to-do-app-qkzs.vercel.app/",
        },
        {
            title: "QR Generator",
            description: "Generate QR codes easily",
            image: "/assets/QR-generator.png",
            link: "https://qr-generator-pearl-three.vercel.app/",
        },
        {
            title: "EV",
            description: "Electric vehicle showcase",
            image: "/assets/ev.png",
            link: "https://ev-web-98q3.vercel.app/",
        },
        
        {
            title: "NGO Website",
            description: "Non-profit organization site",
            image: "/assets/ngo.png",
            link: "https://ngo-web-hazel.vercel.app/",
        },
    ];

    const itemsPerPage = 4;
    const cardsToScroll = 2;
    const maxIndex = projects.length - itemsPerPage;
    
    const handlePrevious = () => {
        setCurrentIndex((prev) => Math.max(prev - cardsToScroll, 0));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => Math.min(prev + cardsToScroll, maxIndex));
    };

    const startIndex = currentIndex;
    const visibleProjects = projects.slice(startIndex, startIndex + itemsPerPage);
    const canGoBack = currentIndex > 0;
    const canGoNext = currentIndex < maxIndex;

    return (
        <Section title="Projects">
            <div className="flex items-center justify-center gap-6 relative">
                {canGoBack && (
                    <button
                        onClick={handlePrevious}
                        className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition"
                    >
                        <ChevronLeft size={24} />
                    </button>
                )}
                {!canGoBack && <div className="w-10"></div>}

                <div className="flex justify-center items-center gap-4 flex-wrap max-w-6xl">
                    {visibleProjects.map((project) => (
                        <a
                            key={project.title}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:-translate-y-0.5 transition duration-300 w-64 border border-gray-200 rounded-xl overflow-hidden cursor-pointer block"
                        >
                            <img
                                className="w-full h-40 object-cover"
                                src={project.image}
                                alt={project.title}
                                width={256}
                                height={160}
                            />
                            <div className="p-4">
                                <h3 className="text-base font-medium">
                                    {project.title}
                                </h3>
                                <p className="text-gray-500 text-sm mt-1">
                                    {project.description}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>

                {canGoNext && (
                    <button
                        onClick={handleNext}
                        className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition"
                    >
                        <ChevronRight size={24} />
                    </button>
                )}
                {!canGoNext && <div className="w-10"></div>}
            </div>
        </Section>
    );
}