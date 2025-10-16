import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex flex-col justify-center px-4 md:px-8"
        >
            <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-center gap-10">

                <div className="w-full md:w-1/2 text-center md:text-left space-y-6 flex flex-col items-center md:items-start">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                        <span className="block opacity-0 animate-fade-in">Hi, I'm</span>
                        <span className="text-primary opacity-0 animate-fade-in-delay-1"> Deniz</span>
                        <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2">Yılmaz</span>
                    </h1>


                    <span className="text-lg md:text-xl text-muted-foreground max-w-xl opacity-0  animate-fade-in-delay-3 text-center md:text-left">
                        a Computer Engineer focused on full-stack and backend development.
                        Currently pursuing M.Sc. in Computer Science at TU Dresden.
                        Always eager to learn, explore, and grow in new areas.
                    </span>


                    <div className="pt-4 flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in-delay-4 justify-center md:justify-start">
                        <a
                            href="/Deniz-Yilmaz-CV.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cosmic-button"
                        >
                            View CV
                        </a>

                        <a
                            href="#contact"
                            className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
                        >
                            Contact Me
                        </a>
                    </div>
                </div>

                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-primary shadow-lg opacity-0 animate-fade-in-delay-2">
                    <img
                        src="/deniz.jpeg"
                        alt="Deniz Yılmaz"
                        className="w-full h-full object-cover"
                    />
                </div>

            </div>

            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
                <span className="text-sm text-muted-foreground mb-2">Scroll</span>
                <ArrowDown className="h-5 w-5 text-primary" />
            </div>
        </section>
    );
};