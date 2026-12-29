
import { motion } from "framer-motion";
import { ArrowUpRight, Heart, PawPrint } from "lucide-react";
import { Link } from "react-router-dom";

function ServicesCTA() {
    return (
        <section className="relative isolate overflow-hidden bg-pawcare-brown py-20 md:py-28">
            {/* Decorative background elements */}
            <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-pawcare-cream/15" />
            <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-pawcare-cream/10" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-pawcare-olive/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-6">
                <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">

                    {/* Main content */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="max-w-3xl"
                    >
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-pawcare-cream/20 bg-pawcare-white/5 px-4 py-2">
                            <Heart size={15} className="text-pawcare-olive" />
                            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-pawcare-cream">
                                Because Every Paw Matters
                            </span>
                        </div>

                        <h2 className="text-4xl font-bold leading-[1.15] tracking-tight text-pawcare-white sm:text-5xl lg:text-6xl">
                            A Happier, Healthier
                            <span className="mt-2 block text-pawcare-cream">
                                Life Starts With Care.
                            </span>
                        </h2>

                        <p className="mt-6 max-w-xl text-base leading-8 text-pawcare-white/75 md:text-lg">
                            From everyday wellness to those extra-special
                            moments of care, we're here to make every step
                            of your pet's journey a little better.
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-5">
                            <Link
                                to="/contact"
                                className="group inline-flex items-center gap-3 rounded-full bg-pawcare-olive px-7 py-4 font-semibold text-pawcare-white transition-all duration-300 hover:bg-pawcare-cream hover:text-pawcare-brown"
                            >
                                Let's Talk About Your Pet
                                <ArrowUpRight
                                    size={19}
                                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>

                            <span className="text-sm text-pawcare-white/60">
                                We're just a message away.
                            </span>
                        </div>
                    </motion.div>

                    {/* Decorative visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85, rotate: 8 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72"
                    >
                        <div className="absolute inset-0 rounded-full border border-pawcare-cream/20" />
                        <div className="absolute inset-5 rounded-full border border-pawcare-cream/15" />

                        <div className="relative flex h-44 w-44 items-center justify-center rounded-full bg-pawcare-cream sm:h-52 sm:w-52">
                            <PawPrint
                                size={100}
                                strokeWidth={1.2}
                                className="text-pawcare-brown"
                            />
                        </div>

                        <div className="absolute right-1 top-8 rounded-full bg-pawcare-olive p-4 text-pawcare-white shadow-xl">
                            <Heart size={25} fill="currentColor" />
                        </div>

                        <div className="absolute bottom-7 left-0 rounded-full border border-pawcare-cream/20 bg-pawcare-brown px-4 py-2 text-sm font-medium text-pawcare-cream shadow-lg">
                            Care with love
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

export default ServicesCTA;
