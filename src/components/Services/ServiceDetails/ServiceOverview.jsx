
import { motion } from "framer-motion";
import { Heart, ShieldCheck, PawPrint } from "lucide-react";

function ServiceOverview({ service }) {
    return (
        <section className="relative overflow-hidden bg-pawcare-white py-16 md:py-24">

            {/* Decorative Dark Brown Paw Prints */}
            <PawPrint className="pointer-events-none absolute -left-5 top-12 h-24 w-24 -rotate-12 text-pawcare-brown/10" />

            <PawPrint className="pointer-events-none absolute right-[5%] top-16 h-16 w-16 rotate-12 text-pawcare-brown/10" />

            <PawPrint className="pointer-events-none absolute bottom-10 left-[40%] h-12 w-12 -rotate-12 text-pawcare-brown/10" />

            <PawPrint className="pointer-events-none absolute bottom-16 right-[-10px] h-24 w-24 rotate-12 text-pawcare-brown/10" />

            <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">

                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="mb-5 flex items-center gap-3">
                        <span className="h-px w-9 bg-pawcare-olive" />

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-pawcare-olive">
                            About The Service
                        </p>
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-pawcare-brown md:text-5xl">
                        Thoughtful Care for
                        <span className="text-pawcare-olive">
                            {" "}Every Companion.
                        </span>
                    </h2>

                    <p className="mt-6 max-w-xl text-base leading-8 text-pawcare-black/65">
                        {service.description}
                    </p>
                </motion.div>

                {/* Information cards */}
                <motion.div
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="grid gap-5 sm:grid-cols-2"
                >
                    <div className="rounded-3xl bg-pawcare-cream p-7">
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-pawcare-white text-pawcare-olive">
                            <Heart size={23} />
                        </div>

                        <h3 className="text-lg font-bold text-pawcare-brown">
                            Care with Compassion
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-pawcare-black/65">
                            Every pet deserves attention, patience, and care that respects
                            their individual needs.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-pawcare-brown p-7">
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-pawcare-white/10 text-pawcare-cream">
                            <ShieldCheck size={23} />
                        </div>

                        <h3 className="text-lg font-bold text-pawcare-white">
                            Focused on Wellbeing
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-pawcare-white/70">
                            Our approach puts your companion's comfort and overall wellbeing
                            at the centre of every service.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default ServiceOverview;
