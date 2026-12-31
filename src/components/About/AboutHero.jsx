
import { motion } from "framer-motion";
import { ArrowDown, PawPrint } from "lucide-react";

function AboutHero() {
    return (
        <section className="relative overflow-hidden bg-pawcare-cream py-16 md:py-24">

            <div className="hidden lg:block absolute left-20 top-15 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>
            <div className="hidden lg:block absolute left-80 bottom-5 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>

            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="relative z-10"
                >
                    <div className="mb-7 flex items-center gap-3">
                        <span className="h-px w-9 bg-pawcare-olive" />
                        <span className="text-xs font-bold uppercase tracking-[3px] text-pawcare-olive">
                            A Little About Us
                        </span>
                    </div>

                    <h1 className="max-w-xl font-serif text-5xl font-bold leading-[1.12] tracking-tight text-pawcare-brown sm:text-6xl lg:text-7xl">
                        More than care.
                        <span className="mt-2 block font-normal italic text-pawcare-olive">
                            It's a connection.
                        </span>
                    </h1>

                    <p className="mt-7 max-w-lg text-base leading-8 text-pawcare-brown/80 md:text-lg">
                        Every wag, every purr, every little personality
                        deserves to be understood. We're here to make
                        caring for your pets feel a little more personal,
                        every step of the way.
                    </p>

                    <div className="mt-9 flex flex-wrap items-center gap-5">
                        <a
                            href="#our-story"
                            className="group inline-flex items-center gap-3 rounded-full bg-pawcare-brown px-6 py-3.5 text-sm font-semibold text-pawcare-white transition-all duration-300 hover:bg-pawcare-olive"
                        >
                            Discover Our Story
                            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
                        </a>

                        <div className="flex items-center gap-2 text-sm font-medium text-pawcare-brown/70">
                            <PawPrint className="h-5 w-5 text-pawcare-olive" />
                            Made with love for pets
                        </div>
                    </div>
                </motion.div>

                {/* Right Image */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                    className="relative mx-auto w-full max-w-xl"
                >
                    <div className="absolute -right-4 -top-4 h-32 w-32 rounded-tr-[4rem] bg-pawcare-olive/30" />

                    <div className="relative overflow-hidden rounded-[2rem] rounded-bl-[5rem] shadow-xl">
                        <img
                            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1100&q=85"
                            alt="Happy dogs enjoying time together"
                            className="h-[380px] w-full object-cover sm:h-[470px] lg:h-[520px]"
                        />
                    </div>

                    {/* Floating Caption */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-pawcare-gray bg-pawcare-white p-4 shadow-lg sm:-left-8"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pawcare-cream text-pawcare-olive">
                            <PawPrint className="h-6 w-6" />
                        </div>

                        <div>
                            <p className="font-serif text-lg font-bold text-pawcare-brown">
                                Every pet matters.
                            </p>
                            <p className="text-xs text-pawcare-brown/65">
                                Every visit, every time.
                            </p>
                        </div>
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
}

export default AboutHero;
