import { NavLink } from "react-router-dom";
import { ArrowRight, Phone, PawPrint } from "lucide-react";

function Hero() {
    return (
        <section className="relative bg-[#FAF5ED] pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden">
            {/* Subtle decorative paw print */}
            <div className="hidden lg:block absolute top-28 left-[38%] text-[#E5D8C5] opacity-70 pointer-events-none">
                <PawPrint className="w-12 h-12 fill-[#E5D8C5] -rotate-12" />
            </div>



            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="relative z-10">
                    {/* Pill Badge */}
                    <div className="inline-flex items-center gap-1.5 bg-[#A3B16E] text-white text-xs font-medium px-4 py-1.5 rounded-full mb-6 shadow-xs">
                        <span>●</span><span>Healthy Pets. Happy Lives.</span>

                    </div>

                    {/* Heading */}
                    <h1 className="text-5xl sm:text-6xl font-bold text-[#4A2E1B] leading-[1.08] tracking-tight mb-5 font-serif">
                        Care that
                        <br />
                        feels like{" "}
                        <span className="italic text-[#79A242] font-semibold">
                            home.
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-[#6B5444] text-base md:text-lg leading-relaxed mb-8 max-w-md">
                        Compassionate veterinary care and wellness for your beloved pets.
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-4">
                        <NavLink
                            to="/appointment"
                            className="group inline-flex items-center gap-2 bg-pawcare-brown hover:bg-[#4A2E1B] text-white px-6 py-3 rounded-full text-sm font-medium transition-colors duration-300 shadow-sm"
                        >
                            <span>Book an Appointment</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </NavLink>

                        <a
                            href="tel:6085550129"
                            className="inline-flex items-center gap-2 border border-[#D6C7B5] bg-white/70 hover:bg-white text-[#4A2E1B] px-6 py-3 rounded-full text-sm font-medium transition-colors duration-300"
                        >
                            <Phone className="w-4 h-4 text-[#694630]" />
                            <span>(608) 555-0129</span>
                        </a>
                    </div>
                </div>

                {/* Right Image with Olive Accent */}
                <div className="relative">
                    {/* Decorative olive-green backdrop */}
                    <div className="absolute -top-3 -right-3 w-32 h-60 bg-[#9EB067] rounded-3xl -z-0" />
                    <div className="absolute -bottom-3 -left-3 w-28 h-35 bg-[#9EB067] rounded-3xl -z-0" />

                    <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-lg border-4 border-[#FAF5ED]">
                        <img
                            src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1000&q=80"
                            alt="Veterinarian caring for a happy golden retriever"
                            className="w-full h-[360px] sm:h-[420px] object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
