
import { useState } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
    Stethoscope,
    Scissors,
    ShieldCheck,
    Heart,
    ArrowRight,
    CheckCircle2,
    PawPrint,
    Apple,
} from "lucide-react";

import useServices from "../../hooks/useServices";

const serviceIcons = {
    "veterinary-consultation": Stethoscope,
    vaccination: ShieldCheck,
    "health-checkups": Heart,
    "pet-grooming": Scissors,
    "nutrition-guidance": Apple,
    "pet-wellness-care": PawPrint,
};

function ServiceCard({ service, index }) {
    const [isFlipped, setIsFlipped] = useState(false);
    const Icon = serviceIcons[service.slug] || PawPrint;

    return (
        <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
            }}
            className="group"
        >
            <div
                className="relative h-[340px] w-full cursor-pointer"
                style={{ perspective: "1200px" }}
                onMouseLeave={() => setIsFlipped(false)}
            >
                <div
                    className={`relative h-full w-full rounded-3xl transition-transform duration-700 ease-in-out [transform-style:preserve-3d] ${isFlipped
                            ? "[transform:rotateY(180deg)]"
                            : "group-hover:[transform:rotateY(180deg)]"
                        }`}
                    onClick={() => setIsFlipped((prev) => !prev)}
                >
                    {/* Front Face */}
                    <div className="absolute inset-0 overflow-hidden rounded-3xl border border-pawcare-gray bg-pawcare-white shadow-sm [backface-visibility:hidden]">
                        <div className="h-[245px] overflow-hidden">
                            <img
                                src={service.image}
                                alt={service.title}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>

                        <div className="flex h-[95px] flex-col items-center justify-center gap-1.5">
                            <h3 className="text-lg font-semibold text-pawcare-brown">
                                {service.title}
                            </h3>

                            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-pawcare-olive">
                                <PawPrint className="h-3.5 w-3.5" />
                                Tap to explore
                            </span>
                        </div>
                    </div>

                    {/* Back Face */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-pawcare-brown bg-pawcare-brown p-6 text-center text-pawcare-white shadow-lg [transform:rotateY(180deg)] [backface-visibility:hidden]">
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-pawcare-olive/40 bg-pawcare-olive/15 text-pawcare-cream">
                            <Icon className="h-7 w-7" strokeWidth={1.7} />
                        </div>

                        <span className="mb-1 text-[11px] font-bold tracking-[2px] text-pawcare-olive">
                            SERVICE {String(index + 1).padStart(2, "0")}
                        </span>

                        <h3 className="font-serif text-2xl font-bold">
                            {service.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-pawcare-cream/80">
                            {service.description}
                        </p>

                        <ul className="mt-4 space-y-2 text-left">
                            {service.highlights.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-center gap-2 text-xs text-pawcare-cream"
                                >
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-pawcare-olive" />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <NavLink
                            to={`/services/${service.slug}`}
                            onClick={(event) => event.stopPropagation()}
                            className="mt-5 inline-flex items-center gap-2 border-b border-pawcare-olive pb-1 text-sm font-semibold text-pawcare-white transition-colors hover:text-pawcare-olive"
                        >
                            Explore Service
                            <ArrowRight className="h-4 w-4" />
                        </NavLink>
                    </div>
                </div>
            </div>
        </motion.article>
    );
}

function Services() {
    const { services, loading, error } = useServices();

    return (
        <section
            id="services"
            className="relative overflow-hidden bg-pawcare-cream px-6 py-16 md:py-24"
        >
            <PawPrint className="pointer-events-none absolute right-[7%] top-10 h-12 w-12 rotate-[-20deg] text-pawcare-brown opacity-15" />

            <div className="mx-auto max-w-7xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12 text-center"
                >
                    <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-pawcare-olive">
                        <span className="h-px w-7 bg-pawcare-olive" />
                        What We Offer
                        <span className="h-px w-7 bg-pawcare-olive" />
                    </span>

                    <h2 className="font-serif text-3xl font-bold text-pawcare-brown md:text-5xl">
                        Our Pet Care Services
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-pawcare-brown/75 md:text-base">
                        Everything your beloved pet needs, delivered with
                        compassion, expertise, and a whole lot of love.
                    </p>
                </motion.div>

                {/* Service Cards */}
                {loading ? (
                    <p className="py-12 text-center text-pawcare-brown">
                        Loading services...
                    </p>
                ) : error ? (
                    <p className="py-12 text-center text-pawcare-brown">
                        Unable to load services. Please try again later.
                    </p>
                ) : services.length === 0 ? (
                    <p className="py-12 text-center text-pawcare-brown">
                        No services are currently available.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {services.map((service, index) => (
                            <ServiceCard
                                key={service.id}
                                service={service}
                                index={index}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default Services;
