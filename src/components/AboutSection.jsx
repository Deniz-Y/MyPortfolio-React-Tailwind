import { Code, User, Briefcase, BookOpen, Award } from "lucide-react";

export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            <div className="container max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    About <span className="text-primary">Me</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Personal Intro */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">
                            Passionate Software Engineer
                        </h3>
                        <p className="text-muted-foreground">
                            I am Deniz Yılmaz, a computer engineer with a double degree in Computer Engineering
                            and Electrical & Electronics Engineering. I specialize in full-stack and backend development, and I am always eager to learn, take on new challenges, and grow my skills in emerging areas. I enjoy building meaningful software solutions that make an impact.
                        </p>
                        <p className="text-muted-foreground">
                            Beyond coding, I enjoy extreme sports and outdoor adventures, including bungee jumping, skydiving, scuba diving, and paragliding. I love challenges that push me to learn and grow.
                        </p>
                    </div>

                    {/* Right Side - Quick Highlights */}
                    <div className="grid grid-cols-1 gap-6">
                        {/* Education */}
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <BookOpen className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">Education</h4>
                                    <p className="text-muted-foreground">
                                        M.Sc. Computer Science, TU Dresden (Oct 2025 - Present) <br />
                                        B.Sc. Computer Engineering & Electrical and Electronics Engineering, Koç University (2019 - 2024, GPA: 3.51 / 4)
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Experience */}
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Briefcase className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">Experience</h4>
                                    <p className="text-muted-foreground">
                                        Senior Software Engineer @ Garanti BBVA (May 2024 – Oct 2025) <br />
                                        - Managed campaign processes, Java & Microservices, Kafka, SQL<br />
                                        Junior Java Developer @ NTT DATA (Jan – May 2024) <br />
                                        - Angular & Spring Boot projects and hands-on development
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};