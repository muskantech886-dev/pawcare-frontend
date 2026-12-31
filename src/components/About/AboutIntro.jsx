
import { motion } from "framer-motion";
import {
    Heart,
    ShieldCheck,
    Stethoscope,
    PawPrint,
    Sparkles,
} from "lucide-react";

const values = [
    {
        icon: Heart,
        title: "Compassion First",
        description: "Gentle attention and kindness in every interaction.",
    },
    {
        icon: Stethoscope,
        title: "Thoughtful Care",
        description: "Putting your pet's comfort and well-being first.",
    },
    {
        icon: ShieldCheck,
        title: "Trust & Comfort",
        description: "Helping families feel confident at every visit.",
    },
];

function AboutIntro() {
    return (
        <section
            id="our-story"
            className=" relative overflow-hidden bg-pawcare-white px-6 py-20 md:py-28"
        >

            <div className="hidden lg:block absolute right-20 bottom-15 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>

            <div className="hidden lg:block absolute left-25 top-20 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-12 h-12 fill-[#E5D6C3] rotate-12" />
            </div>
            <div className="hidden lg:block absolute right-20 top-25-translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>



            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

                {/* Left: Image */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative mx-auto w-full max-w-xl"
                >
                    <div className="absolute -left-4 -top-4 h-32 w-32 rounded-tl-[3rem] bg-pawcare-olive/25" />

                    <div className="relative overflow-hidden rounded-[2rem] rounded-br-[5rem]">
                        <img
                            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1100&q=85"
                            alt="Happy dogs spending time together"
                            className="h-[380px] w-full object-cover sm:h-[480px]"
                            loading="lazy"
                        />
                    </div>



                    <PawPrint className="absolute -bottom-12 -left-7 h-14 w-14 rotate-[-20deg] text-pawcare-olive/30" />
                </motion.div>

                {/* Right: Content */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="pt-5 lg:pt-0"
                >
                    <div className="mb-5 flex items-center gap-3">
                        <span className="h-px w-9 bg-pawcare-olive" />
                        <span className="text-xs font-bold uppercase tracking-[3px] text-pawcare-olive">
                            Who We Are
                        </span>
                    </div>

                    <h2 className="font-serif text-4xl font-bold leading-tight text-pawcare-brown md:text-5xl">
                        A Little More
                        <span className="block italic font-normal text-pawcare-olive">
                            Love in Every Visit.
                        </span>
                    </h2>

                    <p className="mt-6 text-base leading-8 text-pawcare-black/75">
                        At PAWCARE, we understand that pets aren't just
                        part of your life. They're part of your family.
                        Their little habits, their personalities, and
                        the happiness they bring make them truly special.
                    </p>

                    <p className="mt-4 text-sm leading-7 text-pawcare-black/70 md:text-base">
                        That's why we believe pet care should feel
                        personal. From routine wellness visits to
                        grooming and everyday care, every experience
                        should be built around your pet's individual
                        needs and comfort.
                    </p>

                    <p className="mt-4 text-sm leading-7 text-pawcare-black/70 md:text-base">
                        We're here to make caring for your companion
                        a little easier, a little more reassuring,
                        and a whole lot more personal. Because when
                        pets are happy and healthy, the whole family
                        feels it.
                    </p>

                    {/* Care Principles */}
                    <div className="mt-9 space-y-5 border-t border-pawcare-gray pt-7">
                        {values.map((value, index) => {
                            const Icon = value.icon;

                            return (
                                <motion.div
                                    key={value.title}
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.12,
                                    }}
                                    className="flex items-center gap-4"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pawcare-cream text-pawcare-brown">
                                        <Icon className="h-5 w-5" />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-bold text-pawcare-brown">
                                            {value.title}
                                        </h3>
                                        <p className="mt-1 text-xs leading-relaxed text-pawcare-black/60 sm:text-sm">
                                            {value.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

export default AboutIntro;
