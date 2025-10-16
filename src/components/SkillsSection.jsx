import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
    // Frontend
    { name: "HTML/CSS", level: "Intermediate", category: "Frontend" },
    { name: "JavaScript", level: "Intermediate", category: "Frontend" },
    { name: "React", level: "Intermediate", category: "Frontend" },
    { name: "Angular", level: "Basic", category: "Frontend" },
    { name: "Flutter", level: "Basic", category: "Frontend" },
    { name: "Next.js", level: "Basic", category: "Frontend" },
    { name: "Tailwind CSS", level: "Basic", category: "Frontend" },

    // Backend
    { name: "Java", level: "Experienced", category: "Backend" },
    { name: "Spring Boot", level: "Experienced", category: "Backend" },
    { name: "Node.js", level: "Intermediate", category: "Backend" },
    { name: "C#", level: "Intermediate", category: "Backend" },
    { name: "Python", level: "Experienced", category: "Backend" },
    { name: ".NET MVC", level: "Intermediate", category: "Backend" },
    { name: "REST APIs", level: "Experienced", category: "Backend" },
    { name: "gRPC", level: "Basic", category: "Backend" },
    { name: "Microservices", level: "Intermediate", category: "Backend" },
    { name: "AWS Lambda / Serverless", level: "Basic", category: "Backend" },

    // Database
    { name: "SQL", level: "Experienced", category: "Database" },
    { name: "PostgreSQL", level: "Experienced", category: "Database" },
    { name: "Oracle", level: "Experienced", category: "Database" },
    { name: "MongoDB", level: "Intermediate", category: "Database" },
    { name: "DynamoDB", level: "Basic", category: "Database" },

    // Tools & Others
    { name: "Git", level: "Experienced", category: "Tools" },
    { name: "Jenkins", level: "Experienced", category: "Tools" },
    { name: "Kafka", level: "Basic", category: "Tools" },
    { name: "Docker", level: "Intermediate", category: "Tools" },
    { name: "Kubernetes", level: "Basic", category: "Tools" },
    { name: "Postman", level: "Experienced", category: "Tools" },
    { name: "CI/CD Pipelines", level: "Intermediate", category: "Tools" },
    { name: "Logging & Monitoring (Kibana, Grafana)", level: "Experienced", category: "Tools" },

];


const categories = ["All", "Frontend", "Backend", "Database", "Tools"];

export const SkillsSection = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredSkills = skills.filter(
        (skill) => activeCategory === "All" || skill.category === activeCategory
    );

    return (
        <section id="skills" className="py-24 px-4 bg-secondary/30 relative">
            <div className="container max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    My <span className="text-primary">Skills</span>
                </h2>

                <div className="flex flex-wrap justify-center mb-12 gap-4">
                    {categories.map((category, key) => (
                        <button
                            key={key}
                            className={cn(
                                "px-5 py-2 rounded-full transition-colors duration-300 capitalize text-sm md:text-base",
                                activeCategory === category
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-secondary/70 text-foreground hover:bg-secondary"
                            )}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Skill Carts */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSkills.map((skill, key) => (
                        <div
                            key={key}
                            className="bg-card p-6 rounded-lg shadow-xs card-hover flex flex-col justify-between"
                        >
                            <h3 className="font-semibold text-lg mb-2">{skill.name}</h3>
                            <span
                                className={cn(
                                    "text-sm font-medium",
                                    skill.level === "Experienced"
                                        ? "text-green-500"
                                        : skill.level === "Intermediate"
                                            ? "text-yellow-500"
                                            : "text-red-500"
                                )}
                            >
                                {skill.level}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};