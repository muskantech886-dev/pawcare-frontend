
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Heart, PawPrint } from "lucide-react";

function VetsCTA() {
    return (
        <section className="bg-pawcare-white px-6 py-16 md:py-24">
            <div
                className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-pawcare-brown"
                style={{
                    backgroundImage: `
                        linear-gradient(
                            90deg,
                            rgba(23, 23, 23, 0.88) 0%,
                            rgba(23, 23, 23, 0.68) 55%,
                            rgba(23, 23, 23, 0.3) 100%
                        ),
                        url('/vets-cta.webp')
                    `,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                }}
            >
                {/* Decorative Elements */}
                <PawPrint
                    size={180}
                    strokeWidth={0.7}
                    className="pointer-events-none absolute -right-8 -top-8 rotate-12 text-pawcare-white/10"
                />

                <div className="relative z-10 px-7 py-16 md:px-14 md:py-20 lg:px-20">
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="max-w-2xl"
                    >
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-pawcare-cream/25 bg-pawcare-white/10 px-4 py-2 backdrop-blur-sm">
                            <Heart size={15} className="text-pawcare-olive" />
                            <span className="text-xs font-semibold uppercase tracking-[0.17em] text-pawcare-cream">
                                Your Pet Deserves the Best
                            </span>
                        </div>

                        <h2 className="text-3xl font-bold leading-tight text-pawcare-white sm:text-4xl md:text-5xl">
                            Good Care Starts
                            <span className="block font-serif italic font-medium text-pawcare-olive">
                                With the Right People.
                            </span>
                        </h2>

                        <p className="mt-6 max-w-xl text-sm leading-relaxed text-pawcare-white/75 md:text-base">
                            Whether it's a routine check-up or a concern
                            about your furry companion, our team is ready
                            to listen, guide, and care.
                        </p>

                        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                            <a
                                href="/contact"
                                className="group inline-flex items-center justify-center gap-3 rounded-full bg-pawcare-olive px-7 py-4 text-sm font-semibold text-pawcare-white transition-all duration-300 hover:-translate-y-1 hover:bg-pawcare-brown"
                            >
                                <CalendarDays size={18} />
                                Book an Appointment
                                <ArrowUpRight
                                    size={17}
                                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </a>

                            <a
                                href="/contact#contact-details"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-pawcare-white/40 px-7 py-4 text-sm font-semibold text-pawcare-white transition-all duration-300 hover:bg-pawcare-white hover:text-pawcare-brown"
                            >
                                Contact Our Team
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default VetsCTA;
