import { Linkedin, Mail, MapPin } from "lucide-react";

export const ContactSection = () => {
    return (
        <section id="contact" className="py-24 px-4 relative bg-secondary/30">
            <div className="container max-w-5xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Get In <span className="text-primary">Touch</span>
                </h2>

                <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Feel free to reach out for collaborations, questions, or just a friendly hello!
                </p>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Email */}
                    <div className="bg-card p-6 rounded-lg shadow-md flex flex-col items-center space-y-4 hover:scale-105 transition-transform">
                        <div className="p-4 rounded-full bg-primary/10">
                            <Mail className="h-6 w-6 text-primary" />
                        </div>
                        <h4 className="font-semibold">Email</h4>
                        <a
                            href="mailto:deniz_yilmaz.99@outlook.com"
                            className="text-primary hover:underline"
                        >
                            deniz_yilmaz.99@outlook.com
                        </a>
                    </div>

                    {/* Location */}
                    <div className="bg-card p-6 rounded-lg shadow-md flex flex-col items-center space-y-4 hover:scale-105 transition-transform">
                        <div className="p-4 rounded-full bg-primary/10">
                            <MapPin className="h-6 w-6 text-primary" />
                        </div>
                        <h4 className="font-semibold">Location</h4>
                        <span className="text-muted-foreground">Dresden, Germany</span>
                    </div>

                    {/* LinkedIn */}
                    <div className="bg-card p-6 rounded-lg shadow-md flex flex-col items-center space-y-4 hover:scale-105 transition-transform">
                        <div className="p-4 rounded-full bg-primary/10">
                            <Linkedin className="h-6 w-6 text-primary" />
                        </div>
                        <h4 className="font-semibold">LinkedIn</h4>
                        <a
                            href="https://www.linkedin.com/in/denizyilmazz/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                        >
                            View Profile
                        </a>
                    </div>

                    {/* GitHub */}
                    <div className="bg-card p-6 rounded-lg shadow-md flex flex-col items-center space-y-4 hover:scale-105 transition-transform">
                        <div className="p-4 rounded-full bg-primary/10">
                            {/* SVG icon */}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                className="h-6 w-6 text-primary"
                            >
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.26.82-.577v-2.234c-3.338.726-4.033-1.415-4.033-1.415-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.238 1.84 1.238 1.07 1.835 2.807 1.305 3.492.997.108-.774.418-1.305.762-1.605-2.665-.305-5.466-1.335-5.466-5.933 0-1.31.468-2.38 1.235-3.22-.123-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 013.003-.404c1.018.005 2.042.138 3.003.404 2.29-1.552 3.296-1.23 3.296-1.23.655 1.653.242 2.873.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.625-5.475 5.922.43.37.823 1.096.823 2.21v3.28c0 .32.218.694.825.576C20.565 21.796 24 17.3 24 12c0-6.63-5.373-12-12-12z" />
                            </svg>
                        </div>
                        <h4 className="font-semibold">GitHub</h4>
                        <a
                            href="https://github.com/Deniz-Y"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                        >
                            View Profile
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};