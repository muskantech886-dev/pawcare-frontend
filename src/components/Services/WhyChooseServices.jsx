
import { motion } from "framer-motion";
import {
    Heart,
    Stethoscope,
    PawPrint,
    MessageCircleHeart,
    ArrowUpRight,
} from "lucide-react";

const reasons = [
    {
        number: "01",
        icon: Heart,
        title: "A Gentle, Caring Approach",
        description:
            "We understand that every pet is different. That's why kindness, patience, and a gentle approach are at the heart of every interaction.",
    },
    {
        number: "02",
        icon: Stethoscope,
        title: "Attention to Their Wellbeing",
        description:
            "From everyday care to health-related concerns, we value thoughtful attention and responsible guidance for your companion.",
    },
    {
        number: "03",
        icon: PawPrint,
        title: "Care That Feels Personal",
        description:
            "Your pet isn't just another appointment. We take their comfort, individual needs, and personality into consideration.",
    },
    {
        number: "04",
        icon: MessageCircleHeart,
        title: "You're Part of the Journey",
        description:
            "We believe good pet care involves pet parents too. Clear communication helps you feel informed and involved.",
    },
];

function WhyChooseServices() {
    return (
        <section className=" relative overflow-hidden bg-pawcare-white py-20 md:py-28">

            <div className="hidden lg:block absolute right-20 top-15 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>
            <div className="hidden lg:block absolute right-100 bottom-15 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>



            <div className="mx-auto max-w-7xl px-6">

                <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

                    {/* Left Editorial Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <span className="h-px w-9 bg-pawcare-olive" />
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-pawcare-olive">
                                The PAWCARE Difference
                            </span>
                        </div>

                        <h2 className="text-4xl font-bold leading-[1.15] tracking-tight text-pawcare-brown sm:text-5xl md:text-6xl">
                            It's Not Just
                            <span className="block font-serif font-medium italic text-pawcare-olive">
                                What We Do.
                            </span>
                            It's How We Care.
                        </h2>

                        <p className="mt-7 max-w-lg text-base leading-8 text-pawcare-black/65">
                            Choosing care for your pet is personal.
                            You want someone who understands that they're
                            family, not just another appointment.
                        </p>

                        <p className="mt-4 max-w-lg text-base leading-8 text-pawcare-black/65">
                            That's the feeling we want every pet and
                            pet parent to experience at PAWCARE — a
                            little more understanding, a little more
                            attention, and care that comes from the heart.
                        </p>

                        {/* Image */}
                        <div className="relative mt-10 overflow-hidden rounded-[2rem]">
                            <img
                                src="/whyservice.png"
                                alt="A veterinarian gently caring for a happy dog"
                                loading="lazy"
                                className="h-[280px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[340px]"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-pawcare-black/50 via-transparent to-transparent" />

                            <div className="absolute bottom-6 left-6 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-pawcare-olive text-pawcare-white">
                                    <Heart size={20} />
                                </div>
                                <p className="text-sm font-semibold text-pawcare-white">
                                    Every little paw matters.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Reasons */}
                    <div className="space-y-0">
                        {reasons.map((reason, index) => {
                            const Icon = reason.icon;

                            return (
                                <motion.div
                                    key={reason.number}
                                    initial={{ opacity: 0, x: 25 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.55,
                                        delay: index * 0.1,
                                    }}
                                    className="group flex gap-5 border-b border-pawcare-gray/60 py-8 first:pt-0 last:border-b-0"
                                >
                                    {/* Number and Icon */}
                                    <div className="flex shrink-0 flex-col items-center gap-3">
                                        <span className="text-xs font-bold tracking-widest text-pawcare-black/30">
                                            {reason.number}
                                        </span>

                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pawcare-cream transition-all duration-300 group-hover:bg-pawcare-olive">
                                            <Icon
                                                size={22}
                                                strokeWidth={1.7}
                                                className="text-pawcare-olive transition-colors duration-300 group-hover:text-pawcare-white"
                                            />
                                        </div>
                                    </div>

                                    {/* Text */}
                                    <div className="flex-1 pt-1">
                                        <h3 className="text-lg font-bold text-pawcare-brown transition-colors duration-300 group-hover:text-pawcare-olive sm:text-xl">
                                            {reason.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-pawcare-black/60 sm:text-base">
                                            {reason.description}
                                        </p>
                                    </div>

                                    <ArrowUpRight
                                        size={19}
                                        className="mt-2 shrink-0 text-pawcare-black/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-pawcare-olive"
                                    />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default WhyChooseServices;
