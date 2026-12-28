
import { motion } from "framer-motion";
import { Heart, PawPrint, Home, ShieldCheck } from "lucide-react";

const reasons = [
    {
        step: "01",
        title: "Expert Care",
        subtitle: "by Professionals",
        description:
            "Licensed veterinarians and specialists delivering accurate diagnostics and gentle treatment.",
        icon: Heart,
        image: "/service4.png",
        alt: "Veterinarian gently examining a golden retriever",
    },
    {
        step: "02",
        title: "Compassionate",
        subtitle: "Pet Wellness",
        description:
            "Calm, fear-free handling designed around comfort, preventive routines, and emotional ease.",
        icon: PawPrint,
        image: "/service1.png",
        alt: "Puppy and kitten resting peacefully together",
    },
    {
        step: "03",
        title: "Modern",
        subtitle: "Facilities",
        description:
            "Clean, well-equipped exam and grooming spaces built for safety and quick recovery.",
        icon: Home,
        image: "/service2.png",
        alt: "Modern sunlit veterinary examination room",
    },
    {
        step: "04",
        title: "Trusted by",
        subtitle: "Pet Owners",
        description:
            "Transparent guidance and lasting relationships with families across every life stage.",
        icon: ShieldCheck,
        image: "/service3.png",
        alt: "Happy pet owner with golden retriever and veterinarian",
    },
];

function WhyChooseUs() {
    return (
        <section className="relative overflow-hidden bg-[#FAF5ED] px-6 py-16 md:py-24">

            {/* Left and Right Decorative Paw Prints */}
            <div className="pointer-events-none absolute inset-0 z-0">

                <PawPrint
                    className="absolute left-[20%] top-[15%] h-10 w-10 -rotate-12 text-[#694630] opacity-20"
                    fill="#694630"
                    stroke="#694630"
                />

                <PawPrint
                    className="absolute right-[25%] top-[20%] h-20 w-20 rotate-12 text-[#694630] opacity-20"
                    fill="#694630"
                    stroke="#694630"
                />

                <PawPrint
                    className="absolute left-[9%] top-[48%] h-12 w-12 rotate-45 text-[#694630] opacity-15"
                    fill="#694630"
                    stroke="#694630"
                />

                <PawPrint
                    className="absolute right-[20%] top-[50%] h-10 w-10 -rotate-12 text-[#694630] opacity-15"
                    fill="#694630"
                    stroke="#694630"
                />

                <PawPrint
                    className="absolute bottom-[12%] left-[10%] h-11 w-11 rotate-12 text-[#694630] opacity-20"
                    fill="#694630"
                    stroke="#694630"
                />

                <PawPrint
                    className="absolute bottom-[37%] right-[10%] h-12 w-12 -rotate-12 text-[#694630] opacity-20"
                    fill="#694630"
                    stroke="#694630"
                />

            </div>

            <div className="relative z-10 mx-auto max-w-5xl">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="mb-14 text-center"
                >
                    <span className="inline-block rounded-full bg-[#E9E4CF] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#694630] uppercase">
                        Our Standard
                    </span>

                    <h2 className="mt-3 font-serif text-3xl font-bold text-[#4A2E1B] md:text-4xl">
                        Why Choose PAWCARE?
                    </h2>

                    <p className="mt-1.5 text-sm text-[#6B5444] md:text-base">
                        Because they deserve the best.
                    </p>
                </motion.div>

                {/* Center Stepper */}
                <div className="relative">

                    {/* Vertical Track */}
                    <div
                        aria-hidden="true"
                        className="absolute top-2 bottom-2 left-6 w-px -translate-x-1/2 bg-[#D8CBB8] md:left-1/2"
                    />

                    {/* Animated Progress Fill */}
                    <motion.div
                        aria-hidden="true"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="absolute top-2 bottom-2 left-6 w-[2px] -translate-x-1/2 origin-top bg-[#79A242] md:left-1/2"
                    />

                    <div className="space-y-10 md:space-y-14">

                        {reasons.map((item, index) => {
                            const Icon = item.icon;
                            const isEven = index % 2 === 0;

                            return (
                                <motion.div
                                    key={item.step}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    transition={{
                                        duration: 0.45,
                                        delay: index * 0.08,
                                        ease: "easeOut",
                                    }}
                                    className="relative grid grid-cols-[48px_1fr] items-center gap-4 md:grid-cols-[1fr_72px_1fr] md:gap-6"
                                >

                                    {/* Left Side */}
                                    <div className="hidden md:block">
                                        {isEven && (
                                            <StepCard item={item} align="left" />
                                        )}
                                    </div>

                                    {/* Center Stepper Node */}
                                    <div className="relative z-10 flex flex-col items-center justify-center">
                                        <motion.div
                                            whileHover={{ scale: 1.08 }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 320,
                                                damping: 20,
                                            }}
                                            className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#FAF5ED] bg-[#694630] text-[#FAF5ED] shadow-sm transition-colors duration-300 hover:bg-[#79A242] md:h-14 md:w-14"
                                        >
                                            <Icon
                                                className="h-5 w-5 md:h-6 md:w-6"
                                                strokeWidth={1.8}
                                            />
                                        </motion.div>

                                        <span className="mt-1 rounded-full bg-[#E9E4CF] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#694630]">
                                            {item.step}
                                        </span>
                                    </div>

                                    {/* Right Side / Mobile Card */}
                                    <div className="md:col-start-3">
                                        <div className="md:hidden">
                                            <StepCard item={item} align="left" />
                                        </div>

                                        {!isEven && (
                                            <div className="hidden md:block">
                                                <StepCard item={item} align="left" />
                                            </div>
                                        )}
                                    </div>

                                </motion.div>
                            );
                        })}

                    </div>
                </div>
            </div>
        </section>
    );
}

function StepCard({ item, align }) {
    const isRight = align === "right";

    return (
        <div
            className={`group overflow-hidden rounded-2xl border border-[#E5DAC9] bg-white/95 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#79A242]/60 hover:shadow-md ${isRight ? "md:text-right" : "md:text-left"
                }`}
        >
            {/* Card Image */}
            <div className="relative h-40 w-full overflow-hidden bg-[#E9E4CF] sm:h-44">
                <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span
                    className={`absolute top-3 rounded-full bg-[#FAF5ED]/90 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#694630] backdrop-blur-xs ${isRight ? "left-3" : "right-3"
                        }`}
                >
                    STEP {item.step}
                </span>
            </div>

            {/* Card Content */}
            <div className="p-5">
                <div
                    className={`flex flex-wrap items-baseline gap-2 ${isRight ? "md:justify-end" : "md:justify-start"
                        }`}
                >
                    <h3 className="font-serif text-lg font-bold text-[#4A2E1B]">
                        {item.title}
                    </h3>

                    <span className="text-xs font-semibold text-[#79A242]">
                        {item.subtitle}
                    </span>
                </div>

                <p className="mt-1.5 text-sm leading-relaxed text-[#6B5444]">
                    {item.description}
                </p>
            </div>
        </div>
    );
}

export default WhyChooseUs;
