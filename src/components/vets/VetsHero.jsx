
import { motion } from "framer-motion";
import { ArrowDown, Heart, PawPrint } from "lucide-react";

function VetsHero() {
    return (
        <section
            className="relative isolate flex min-h-[480px] items-center overflow-hidden bg-pawcare-brown px-6 py-28 md:min-h-[560px] md:py-36"
            style={{
                backgroundImage: `
                    linear-gradient(
                        90deg,
                        rgba(23, 23, 23, 0.88) 0%,
                        rgba(23, 23, 23, 0.65) 48%,
                        rgba(23, 23, 23, 0.2) 100%
                    ),
                    url('/vetshero.webp')
                `,
                backgroundPosition: "center",
                backgroundSize: "cover",
            }}
        >
            <div className="mx-auto w-full max-w-7xl">
                <div className="max-w-3xl">

                    {/* Eyebrow */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-7"
                    >
                        <span className="inline-flex items-center gap-2 rounded-full border border-pawcare-cream/25 bg-pawcare-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-pawcare-cream backdrop-blur-sm">
                            <Heart size={14} className="text-pawcare-olive" />
                            The People Behind the Care
                        </span>
                    </motion.div>

                    {/* Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="mb-7 text-4xl font-bold leading-[1.12] tracking-tight text-pawcare-white sm:text-5xl md:text-7xl"
                    >
                        Meet the People
                        <br />
                        Who Care for
                        <span className="block font-serif italic font-medium text-pawcare-olive">
                            Every Little Paw.
                        </span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="mb-9 max-w-xl text-base leading-relaxed text-pawcare-white/75 md:text-lg"
                    >
                        Behind every healthy, happy pet is a team that
                        genuinely cares. Get to know the people dedicated
                        to your pet's comfort, health, and happiness.
                    </motion.p>

                    {/* CTA */}
                    <motion.a
                        href="#our-vets"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        whileHover={{ y: -3 }}
                        className="group inline-flex items-center gap-3 rounded-full bg-pawcare-olive px-7 py-4 font-semibold text-pawcare-white shadow-lg shadow-pawcare-black/15 transition-colors hover:bg-pawcare-brown"
                    >
                        Meet Our Team
                        <ArrowDown
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-y-1"
                        />
                    </motion.a>
                </div>
            </div>

            {/* Decorative paw */}
            <PawPrint
                size={180}
                strokeWidth={0.6}
                className="pointer-events-none absolute -bottom-10 right-10 hidden text-pawcare-white/10 lg:block"
            />
        </section>
    );
}

export default VetsHero;
