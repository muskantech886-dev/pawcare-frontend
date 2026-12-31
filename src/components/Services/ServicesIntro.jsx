
import { motion } from "framer-motion";
import {
    HeartHandshake,
    ShieldCheck,
    Sparkles,
    ArrowUpRight,
    PawPrint,
} from "lucide-react";

const carePrinciples = [
    {
        icon: HeartHandshake,
        number: "01",
        title: "Care with Heart",
        description:
            "Every pet is treated with patience, kindness, and genuine attention.",
    },
    {
        icon: ShieldCheck,
        number: "02",
        title: "Thoughtful Attention",
        description:
            "We focus on understanding each pet's individual needs and comfort.",
    },
    {
        icon: Sparkles,
        number: "03",
        title: "Everyday Wellness",
        description:
            "Small acts of care that help support happier, healthier lives.",
    },
];

function ServicesIntro() {
    return (
        <section className="relative overflow-hidden bg-pawcare-white py-20 md:py-28">

            <div className="hidden lg:block absolute right-20 bottom-15 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>
            <div className="hidden lg:block absolute left-20 top-15 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>


            <div className="hidden lg:block absolute right-20 top-15 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-16 h-16 fill-[#E5D6C3] rotate-12" />
            </div>

            <div className="hidden lg:block absolute right-50 top-100 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-16 h-16 fill-[#E5D6C3] rotate-12" />
            </div>

            <div className="mx-auto max-w-7xl px-6">

                {/* Main Introduction */}
                <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">

                    {/* Left Heading */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <span className="h-px w-9 bg-pawcare-olive" />
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pawcare-olive">
                                More Than Just Pet Care
                            </p>
                        </div>

                        <h2 className="max-w-xl text-4xl font-bold leading-[1.15] tracking-tight text-pawcare-brown sm:text-5xl md:text-6xl">
                            Because Their
                            <span className="block font-serif font-medium italic text-pawcare-olive">
                                Happiness
                            </span>
                            Means Everything.
                        </h2>

                        <div className="mt-8 flex items-center gap-3 text-pawcare-olive">
                            <PawPrint size={22} />
                            <span className="text-sm font-medium text-pawcare-brown/70">
                                A little care goes a long way.
                            </span>
                        </div>
                    </motion.div>

                    {/* Right Description */}
                    <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="pt-2 lg:pt-12"
                    >
                        <p className="text-lg leading-relaxed text-pawcare-black/75 md:text-xl">
                            Pets aren't just part of our lives. They're
                            family. And just like every family member,
                            they deserve care that understands them.
                        </p>

                        <p className="mt-6 text-base leading-relaxed text-pawcare-black/60">
                            At PAWCARE, we bring together a range of
                            services designed to support your pet's
                            everyday needs. From routine care to their
                            comfort and wellbeing, our approach is built
                            around making every visit a little easier
                            and more reassuring.
                        </p>

                        <a
                            href="#services-list"
                            className="group mt-8 inline-flex items-center gap-3 border-b border-pawcare-olive/50 pb-2 text-sm font-semibold text-pawcare-brown transition-colors hover:text-pawcare-olive"
                        >
                            Discover What We Offer
                            <ArrowUpRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </a>
                    </motion.div>
                </div>

                {/* Care Principles */}
                <div className="mt-20 grid grid-cols-1 gap-5 border-t border-pawcare-gray/60 pt-10 sm:grid-cols-2 lg:grid-cols-3">
                    {carePrinciples.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.number}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.55,
                                    delay: index * 0.12,
                                }}
                                className="group rounded-2xl p-6 transition-colors duration-300 hover:bg-pawcare-cream/60 sm:p-7"
                            >
                                <div className="mb-7 flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pawcare-olive/10 transition-colors duration-300 group-hover:bg-pawcare-olive">
                                        <Icon
                                            size={22}
                                            className="text-pawcare-olive transition-colors duration-300 group-hover:text-pawcare-white"
                                        />
                                    </div>


                                </div>

                                <h3 className="text-xl font-bold text-pawcare-brown">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-sm leading-relaxed text-pawcare-black/60">
                                    {item.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default ServicesIntro;
