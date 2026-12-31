
import { motion } from "framer-motion";
import {
    Target,
    Eye,
    Heart,
    ShieldCheck,
    Sparkles,
    PawPrint,
    ArrowUpRight,
} from "lucide-react";

const values = [
    {
        number: "01",
        icon: Target,
        label: "OUR PURPOSE",
        title: "Our Mission",
        highlight: "Care that makes a difference.",
        description:
            "Our mission is to make quality pet care feel personal, accessible, and reassuring. We aim to support every pet's health and happiness through thoughtful attention, compassionate handling, and care that respects their individual needs.",
        footer: "Every pet deserves to feel safe, loved, and understood.",
    },
    {
        number: "02",
        icon: Eye,
        label: "OUR ASPIRATION",
        title: "Our Vision",
        highlight: "A better world for every paw.",
        description:
            "We envision a community where pets receive the care they deserve and families feel confident in the people looking after them. We want to build lasting relationships through trust, responsible wellness practices, and a genuine love for animals.",
        footer: "Building trust, one little paw at a time.",
    },
];

const principles = [
    {
        icon: Heart,
        title: "Kindness First",
        description: "Treating every pet with patience and compassion.",
    },
    {
        icon: ShieldCheck,
        title: "Care You Can Trust",
        description: "Putting comfort, safety, and well-being first.",
    },
    {
        icon: Sparkles,
        title: "Always Improving",
        description: "Striving to make every care experience better.",
    },
];

function MissionVision() {
    return (
        <section className="relative overflow-hidden bg-pawcare-cream px-6 py-20 md:py-28">
            {/* Decorative Element */}
            <PawPrint className="pointer-events-none absolute -right-8 top-12 h-40 w-40 rotate-[-20deg] text-pawcare-brown/5" />

            <div className="hidden lg:block absolute left-35 top-50 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>

            <div className="hidden lg:block absolute right-20 bottom-43 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>



            <div className="relative mx-auto max-w-7xl">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-14 max-w-2xl text-center md:mb-16"
                >
                    <div className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[3px] text-pawcare-olive">
                        <span className="h-px w-8 bg-pawcare-olive" />
                        What Guides Us
                        <span className="h-px w-8 bg-pawcare-olive" />
                    </div>

                    <h2 className="font-serif text-4xl font-bold leading-tight text-pawcare-brown md:text-5xl">
                        Driven by Purpose.
                        <span className="block font-normal italic text-pawcare-olive">
                            Guided by Compassion.
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-pawcare-brown/70 md:text-base">
                        Everything we do starts with one simple belief:
                        pets deserve thoughtful care, and the people who
                        love them deserve peace of mind.
                    </p>
                </motion.div>

                {/* Mission & Vision Cards */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
                    {values.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.article
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.15,
                                }}
                                className="group relative overflow-hidden rounded-[2rem] border border-pawcare-brown/10 bg-pawcare-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl md:p-12"
                            >
                                {/* Content */}
                                <p className="mb-3 text-[11px] font-bold tracking-[2.5px] text-pawcare-olive">
                                    {item.label}
                                </p>

                                <h3 className="font-serif text-3xl font-bold text-pawcare-brown md:text-4xl">
                                    {item.title}
                                </h3>

                                <h4 className="mt-3 text-base font-semibold text-pawcare-olive md:text-lg">
                                    {item.highlight}
                                </h4>

                                <p className="mt-6 text-sm leading-8 text-pawcare-black/70 md:text-base">
                                    {item.description}
                                </p>

                                {/* Bottom Statement */}
                                <div className="mt-9 flex items-start gap-3 border-t border-pawcare-gray/70 pt-6">
                                    <PawPrint className="mt-0.5 h-5 w-5 shrink-0 text-pawcare-olive" />

                                    <p className="text-sm font-medium italic leading-relaxed text-pawcare-brown">
                                        {item.footer}
                                    </p>
                                </div>

                                <ArrowUpRight className="absolute bottom-8 right-8 h-5 w-5 text-pawcare-olive/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-pawcare-olive" />
                            </motion.article>
                        );
                    })}
                </div>

                {/* Guiding Principles */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-16 border-t border-pawcare-brown/15 pt-10 md:mt-20"
                >
                    <div className="mb-8 text-center">
                        <p className="font-serif text-2xl font-bold text-pawcare-brown">
                            The values behind every visit
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                        {principles.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="flex flex-col items-center text-center"
                                >
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-pawcare-white text-pawcare-olive shadow-sm">
                                        <Icon className="h-5 w-5" />
                                    </div>

                                    <h4 className="font-semibold text-pawcare-brown">
                                        {item.title}
                                    </h4>

                                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-pawcare-black/60">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

export default MissionVision;
