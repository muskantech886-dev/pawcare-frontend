
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
    Heart,
    PawPrint,
    Home,
    ShieldCheck,
    ArrowRight,
    CheckCircle2,
    Sparkles,
} from "lucide-react";

const reasons = [
    {
        title: "Expert Care",
        description: "by experienced professionals",
        icon: Heart,
    },
    {
        title: "Compassionate",
        description: "care for every pet",
        icon: PawPrint,
    },
    {
        title: "Modern Facilities",
        description: "clean and comfortable spaces",
        icon: Home,
    },
    {
        title: "Trusted Care",
        description: "built around your pet's needs",
        icon: ShieldCheck,
    },
];

const images = [
    {
        src: "/service1.png",
        alt: "Pets receiving compassionate care",
        className: "col-span-2 row-span-2",
    },
    {
        src: "/service2.png",
        alt: "Modern pet care facilities",
        className: "col-span-1 row-span-1",
    },
    {
        src: "/service3.png",
        alt: "Happy pet with its caregiver",
        className: "col-span-1 row-span-2",
    },
    {
        src: "/service4.png",
        alt: "Veterinarian caring for a pet",
        className: "col-span-2 row-span-1",
    },
];

function WhyChooseUs() {
    return (
        <section className="overflow-hidden bg-pawcare-white px-6 py-16 md:py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-pawcare-olive/30 bg-pawcare-cream px-4 py-2 text-xs font-semibold uppercase tracking-wider text-pawcare-olive">
                        <PawPrint className="h-4 w-4" />
                        Why Choose PAWCARE
                    </div>

                    <h2 className="max-w-xl font-serif text-4xl font-bold leading-tight text-pawcare-brown md:text-5xl">
                        Going Beyond Care.
                        <span className="block text-pawcare-olive">
                            Creating Happy Lives.
                        </span>
                    </h2>

                    <p className="mt-5 max-w-xl text-sm leading-7 text-pawcare-black/70 md:text-base">
                        Your pets deserve more than ordinary care.
                        At PAWCARE, we combine professional expertise,
                        compassion, and a comfortable environment to
                        make every visit a positive experience.
                    </p>

                    {/* Reasons Grid */}
                    <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                        {reasons.map((reason, index) => {
                            const Icon = reason.icon;

                            return (
                                <motion.div
                                    key={reason.title}
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.45,
                                        delay: index * 0.1,
                                    }}
                                    className="flex items-center gap-3"
                                >
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pawcare-cream text-pawcare-brown transition-colors duration-300 hover:bg-pawcare-olive hover:text-pawcare-white">
                                        <Icon className="h-5 w-5" />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-bold text-pawcare-black md:text-base">
                                            {reason.title}
                                        </h3>

                                        <p className="mt-1 text-xs text-pawcare-black/60 md:text-sm">
                                            {reason.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* CTA */}
                    <NavLink
                        to="/contact"
                        className="group mt-9 inline-flex items-center gap-3 rounded-full bg-pawcare-brown px-7 py-3.5 text-sm font-semibold text-pawcare-white shadow-sm transition-all duration-300 hover:bg-pawcare-olive"
                    >
                        Get to Know Us
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </NavLink>
                </motion.div>

                {/* Right Image Collage */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative mx-auto w-full max-w-xl"
                >
                    <div className="grid h-[430px] grid-cols-3 grid-rows-3 gap-3 sm:h-[520px] sm:gap-4">
                        {images.map((image, index) => (
                            <motion.div
                                key={image.src}
                                whileHover={{ scale: 1.025 }}
                                transition={{ duration: 0.3 }}
                                className={`group relative overflow-hidden rounded-2xl bg-pawcare-cream ${image.className}`}
                            >
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </motion.div>
                        ))}
                    </div>

                    {/* Floating Trust Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        className="absolute -bottom-5 left-1/2 flex w-[85%] -translate-x-1/2 items-center gap-3 rounded-2xl border border-pawcare-gray bg-pawcare-white p-4 shadow-lg sm:-left-7 sm:w-auto sm:translate-x-0"
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pawcare-cream text-pawcare-olive">
                            <CheckCircle2 className="h-7 w-7" />
                        </div>

                        <div>
                            <p className="text-sm font-bold text-pawcare-brown">
                                Care You Can Trust
                            </p>
                            <p className="mt-1 text-xs text-pawcare-black/60">
                                Because they're family.
                            </p>
                        </div>

                        <Sparkles className="ml-auto h-5 w-5 shrink-0 text-pawcare-olive" />
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
}

export default WhyChooseUs;
