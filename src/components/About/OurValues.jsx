
import { motion } from "framer-motion";
import {
    Heart,
    Stethoscope,
    Handshake,
    PawPrint,
    ArrowUpRight,
} from "lucide-react";

const values = [
    {
        number: "01",
        icon: Heart,
        title: "Compassion",
        description:
            "Every pet has its own personality, needs, and little quirks. We believe in meeting each one with patience, kindness, and genuine affection.",
    },
    {
        number: "02",
        icon: Stethoscope,
        title: "Quality Care",
        description:
            "We believe good pet care starts with attention to detail, responsible practices, and a thoughtful approach to every pet's well-being.",
    },
    {
        number: "03",
        icon: Handshake,
        title: "Trust",
        description:
            "Pet parents deserve to feel heard and informed. We value honest conversations, transparency, and relationships built on confidence.",
    },
    {
        number: "04",
        icon: PawPrint,
        title: "Commitment",
        description:
            "Our care goes beyond a single visit. We're dedicated to supporting pets and their families through every stage of their journey.",
    },
];

function OurValues() {
    return (
        <section className="relative  overflow-hidden bg-pawcare-white px-6 py-20 md:py-28">
            {/* //pawprints */}
            <div className="pointer-events-none absolute left-[80%] top-15 opacity-20">
                <PawPrint className="h-10 w-10 rotate-12 text-[#694630]" fill="#694630" stroke="#694630" />
            </div>
            <div className="pointer-events-none absolute left-[5%] top-10 opacity-20">
                <PawPrint className="h-10 w-10 rotate-12 text-[#694630]" fill="#694630" stroke="#694630" />
            </div>
            <div className="pointer-events-none absolute left-[5%] bottom-15 opacity-20">
                <PawPrint className="h-14 w-14 rotate-12 text-[#694630]" fill="#694630" stroke="#694630" />
            </div>

            <div className="mx-auto max-w-7xl">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-14 flex flex-col justify-between gap-6 md:mb-16 lg:flex-row lg:items-end"
                >
                    <div className="max-w-2xl">
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-9 bg-pawcare-olive" />
                            <span className="text-xs font-bold uppercase tracking-[3px] text-pawcare-olive">
                                What We Stand For
                            </span>
                        </div>

                        <h2 className="font-serif text-4xl font-bold leading-tight text-pawcare-brown md:text-5xl">
                            The Values Behind
                            <span className="block font-normal italic text-pawcare-olive">
                                Everything We Do.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-md text-sm leading-7 text-pawcare-black/65 md:text-base">
                        Great pet care is about more than services.
                        It's about the little things that make pets
                        feel comfortable and families feel confident.
                    </p>
                </motion.div>

                {/* Values Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {values.map((value, index) => {
                        const Icon = value.icon;

                        return (
                            <motion.article
                                key={value.title}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.12,
                                }}
                                className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-pawcare-gray/70 bg-pawcare-cream/50 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-pawcare-olive/40 hover:bg-pawcare-white hover:shadow-xl md:p-8"
                            >
                                {/* Number */}
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pawcare-white text-pawcare-olive shadow-sm transition-colors duration-300 group-hover:bg-pawcare-olive group-hover:text-pawcare-white">
                                        <Icon className="h-6 w-6" strokeWidth={1.7} />
                                    </div>

                                    <span className="font-serif text-4xl font-bold text-pawcare-brown/10 transition-colors duration-300 group-hover:text-pawcare-olive/30">
                                        {value.number}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="mt-10">
                                    <h3 className="font-serif text-2xl font-bold text-pawcare-brown">
                                        {value.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-pawcare-black/65">
                                        {value.description}
                                    </p>
                                </div>

                                {/* Bottom Accent */}
                                <div className="mt-auto flex items-center justify-between pt-8">
                                    <span className="h-1 w-12 rounded-full bg-pawcare-olive transition-all duration-500 group-hover:w-20" />

                                    <ArrowUpRight className="h-5 w-5 text-pawcare-brown/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-pawcare-olive" />
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                {/* Closing Statement */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mt-14 flex flex-col items-center justify-center gap-3 text-center"
                >
                    <Heart className="h-5 w-5 fill-pawcare-olive text-pawcare-olive" />

                    <p className="font-serif text-xl italic text-pawcare-brown md:text-2xl">
                        Because every little paw deserves the very best.
                    </p>
                </motion.div>

            </div>
        </section>
    );
}

export default OurValues;
