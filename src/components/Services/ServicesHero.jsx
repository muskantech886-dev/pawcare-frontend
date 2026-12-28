
import { motion } from "framer-motion";
import {
    ArrowDown,
    ArrowUpRight,
    Heart,
    PawPrint,
    Sparkles,
} from "lucide-react";

function ServicesHero() {
    return (
        <section className="relative overflow-hidden bg-pawcare-cream">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

                {/* Left Content */}
                <div className="relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-7 inline-flex items-center gap-2 rounded-full border border-pawcare-olive/30 bg-pawcare-white/60 px-4 py-2"
                    >
                        <PawPrint
                            size={15}
                            className="text-pawcare-olive"
                        />
                        <span className="text-xs font-semibold uppercase tracking-[0.17em] text-pawcare-brown">
                            Thoughtful Care for Every Paw
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, delay: 0.1 }}
                        className="max-w-2xl text-5xl font-bold leading-[1.08] tracking-tight text-pawcare-brown sm:text-6xl lg:text-7xl"
                    >
                        A Little More
                        <span className="block font-serif font-medium italic text-pawcare-olive">
                            Care.
                        </span>
                        A Lot More
                        <span className="block">Happy Paws.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="mt-7 max-w-lg text-base leading-relaxed text-pawcare-black/65 md:text-lg"
                    >
                        Every pet has their own little personality and needs.
                        Explore our care services, thoughtfully designed
                        to help them feel their happiest and healthiest.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="mt-9 flex flex-wrap items-center gap-4"
                    >
                        <a
                            href="#services-list"
                            className="group inline-flex items-center gap-3 rounded-full bg-pawcare-brown px-7 py-4 text-sm font-semibold text-pawcare-white transition-all duration-300 hover:-translate-y-1 hover:bg-pawcare-olive"
                        >
                            Explore Our Services
                            <ArrowDown
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-y-1"
                            />
                        </a>

                        <a
                            href="/contact"
                            className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-pawcare-brown transition-colors hover:text-pawcare-olive"
                        >
                            Talk to Our Team
                            <ArrowUpRight size={17} />
                        </a>
                    </motion.div>

                    {/* Small trust highlight */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="mt-12 flex items-center gap-3 border-t border-pawcare-brown/15 pt-6"
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-pawcare-olive/15">
                            <Heart
                                size={20}
                                className="text-pawcare-olive"
                            />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-pawcare-brown">
                                Care that feels personal
                            </p>
                            <p className="mt-0.5 text-xs text-pawcare-black/55">
                                Because every pet deserves attention.
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Right Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96, x: 25 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.9, delay: 0.15 }}
                    className="relative mx-auto w-full max-w-xl"
                >
                    <div className="relative aspect-[4/4.5] overflow-hidden rounded-[45%_45%_2rem_2rem] bg-pawcare-white">
                        <img
                            src="/service-hero.jpg"
                            alt="A happy dog receiving gentle care"
                            className="h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-pawcare-black/25 via-transparent to-transparent" />
                    </div>

                    {/* Floating Service Card */}
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -bottom-6 -left-3 flex max-w-[230px] items-center gap-3 rounded-2xl border border-pawcare-gray/40 bg-pawcare-white p-4 shadow-xl sm:-left-8"
                    >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pawcare-olive/15">
                            <Sparkles
                                size={21}
                                className="text-pawcare-olive"
                            />
                        </div>

                        <div>
                            <p className="text-sm font-bold text-pawcare-brown">
                                Little Paws, Big Care
                            </p>
                            <p className="mt-1 text-xs text-pawcare-black/55">
                                Care in every little detail.
                            </p>
                        </div>
                    </motion.div>

                    {/* Decorative Shape */}
                    <PawPrint
                        size={85}
                        strokeWidth={0.8}
                        className="absolute -right-5 -top-7 -rotate-12 text-pawcare-olive/30"
                    />
                </motion.div>
            </div>
        </section>
    );
}

export default ServicesHero;
