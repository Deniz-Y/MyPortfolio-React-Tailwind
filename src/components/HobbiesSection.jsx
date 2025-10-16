export const HobbiesSection = () => {
    return (
        <section id="hobbies" className="py-24 px-4 relative bg-secondary/30">
            <div className="container max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    My <span className="text-primary">Hobbies</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Scuba Diving */}
                    <div className="overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform">
                        <img
                            src="/images/scuba.jpeg"
                            alt="Scuba Diving"
                            className="w-full h-64 object-cover"
                        />
                        <h4 className="text-center font-semibold mt-2">Scuba Diving</h4>
                    </div>

                    {/* Paragliding */}
                    <div className="overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform">
                        <img
                            src="/images/paragliding.jpeg"
                            alt="Paragliding"
                            className="w-full h-64 object-cover"
                        />
                        <h4 className="text-center font-semibold mt-2">Paragliding</h4>
                    </div>

                    {/* Sailing */}
                    <div className="overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform">
                        <img
                            src="/images/sailing.jpeg"
                            alt="Sailing"
                            className="w-full h-64 object-cover"
                        />
                        <h4 className="text-center font-semibold mt-2">Sailing</h4>
                    </div>

                    {/* Bungee Jumping */}
                    <div className="overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform">
                        <img
                            src="/images/bungee.jpeg"
                            alt="Bungee Jumping"
                            className="w-full h-64 object-cover"
                        />
                        <h4 className="text-center font-semibold mt-2">Bungee Jumping</h4>
                    </div>
                </div>
            </div>
        </section>
    );
};
