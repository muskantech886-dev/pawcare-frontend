import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { ArrowRight, PawPrint } from "lucide-react";

function AboutSection() {
    return (
        <section className="relative bg-[#F5ECE0] px-6 py-16 md:py-24 overflow-hidden">
            {/* Subtle decorative paw print */}
            <div className="hidden lg:block absolute right-20 top-15 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-16 h-16 fill-[#E5D6C3] rotate-12" />
            </div>

            <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left Image */}
                <motion.div
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="rounded-2xl overflow-hidden shadow-md"
                >
                    <img
                        src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80"
                        alt="Golden retriever and kitten resting together"
                        className="w-full h-[300px] sm:h-[360px] object-cover"
                    />
                </motion.div>

                {/* Right Content */}
                <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="relative z-10 max-w-xl"
                >
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#4A2E1B] mb-4">
                        About PAWCARE
                    </h2>

                    <p className="text-[#6B5444] text-base md:text-lg leading-relaxed mb-7">
                        We&apos;re more than a clinic – we&apos;re a caring community
                        dedicated to the health and happiness of your pets. With
                        experienced veterinarians and modern facilities, we
                        provide the best care, because they deserve it.
                    </p>

                    <NavLink
                        to="/about"
                        className=" group inline-flex items-center gap-2 bg-[#694630] hover:bg-[#4A2E1B] text-white px-6 py-3 rounded-full text-sm font-medium transition-colors duration-300 shadow-sm"
                    >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </NavLink>
                </motion.div>
            </div>
        </section>
    );
}

export default AboutSection;
