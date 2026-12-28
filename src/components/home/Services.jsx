import { useEffect, useRef, useState } from "react";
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
} from "lucide-react";

const services = [
    {
        id: "veterinary-care",
        number: "01",
        title: "Veterinary Care",
        tagline: "For their health and comfort.",
        description:
            "Comprehensive diagnostics, vaccinations, sick visits, and gentle medical treatment delivered by licensed veterinarians.",
        highlights: [
            "Health exams & diagnostics",
            "Core & lifestyle vaccinations",
            "Same-day medical support",
        ],
        icon: Stethoscope,
        path: "/services",
    },
    {
        id: "grooming",
        number: "02",
        title: "Grooming",
        tagline: "A little extra pampering.",
        description:
            "Calm, coat-safe baths, trimming, nail care, and styling tailored to your pet's breed, skin sensitivity, and comfort.",
        highlights: [
            "Soothing baths & blowouts",
            "Breed-appropriate trims",
            "Ear & nail maintenance",
        ],
        icon: Scissors,
        path: "/services",
    },
    {
        id: "wellness",
        number: "03",
        title: "Wellness",
        tagline: "Healthy habits for life.",
        description:
            "Preventive care plans, parasite protection, dental checks, and nutrition guidance to keep pets thriving at every stage.",
        highlights: [
            "Annual preventive checkups",
            "Nutrition & weight plans",
            "Parasite & dental care",
        ],
        icon: ShieldCheck,
        path: "/services",
    },
    {
        id: "personal-attention",
        number: "04",
        title: "Personal Attention",
        tagline: "Care made for every pet.",
        description:
            "Unrushed, fear-free handling and tailored check-ins for anxious, senior, or recovering companions.",
        highlights: [
            "Fear-free handling",
            "Senior & recovery support",
            "Direct owner updates",
        ],
        icon: Heart,
        path: "/services",
    },
];

function Services() {
    const [activeId, setActiveId] = useState(services[0].id);
    const detailRefs = useRef({});

    useEffect(() => {
        const observers = [];

        services.forEach((service) => {
            const el = detailRefs.current[service.id];
            if (!el) return;

            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setActiveId(service.id);
                    }
                },
                {
                    rootMargin: "-25% 0px -50% 0px",
                    threshold: 0.1,
                }
            );

            observer.observe(el);
            observers.push(observer);
        });

        return () => observers.forEach((obs) => obs.disconnect());
    }, []);

    const handleSelectService = (id) => {
        setActiveId(id);
        detailRefs.current[id]?.scrollIntoView({
            behavior: "smooth",
            block: "center",
        });
    };

    return (
        <section id="services" className="bg-[#FAF5ED] px-6 py-16 md:py-24 relative ">
            {/* Paw Prints */}
            <PawPrint
                className="pointer-events-none absolute right-[8%] top-8 h-10 w-10 rotate-[-20deg] text-[#694630] opacity-20"
                fill="#694630"
                stroke="#694630"
            />

            <div className="mx-auto max-w-7xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="mb-12 text-center lg:text-left"
                >
                    <div className="flex items-center justify-center gap-4 lg:justify-start">
                        <h2 className="font-serif text-3xl font-bold text-[#4A2E1B] md:text-4xl">
                            Our Pet Care Services
                        </h2>
                        <span className="hidden h-px flex-1 max-w-32 bg-[#E2D6C6] sm:block" />
                    </div>
                    <p className="mt-2 text-sm text-[#6B5444] md:text-base">
                        Everything your pet needs under one roof.
                    </p>
                </motion.div>

                {/* Two-Part Layout */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
                    {/* Left Part: Sticky Service Names */}
                    <aside className="lg:sticky lg:top-[30%] lg:col-span-5">
                        <div className="rounded-2xl border border-[#E8DFD3] bg-[#FBF8F3] p-4 shadow-xs">
                            <p className="mb-3 px-2 text-xs font-semibold tracking-[2px] text-[#7A6352] uppercase">
                                Services
                            </p>
                            <nav aria-label="Service navigation" className="space-y-2">
                                {services.map((service) => {
                                    const Icon = service.icon;
                                    const isActive = activeId === service.id;

                                    return (
                                        <button
                                            key={service.id}
                                            type="button"
                                            onClick={() => handleSelectService(service.id)}
                                            className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-200 ${isActive
                                                ? "border-[#694630] bg-[#694630] text-[#FAF5ED] shadow-sm"
                                                : "border-transparent bg-[#FAF5ED]/70 text-[#4A2E1B] hover:border-[#D6C7B5] hover:bg-[#E9E4CF]/60"
                                                }`}
                                        >
                                            <div className="flex min-w-0 items-center gap-3">
                                                <span
                                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${isActive
                                                        ? "bg-[#79A242] text-white"
                                                        : "bg-[#E6E5C8] text-[#4A2E1B] group-hover:bg-[#79A242] group-hover:text-white"
                                                        }`}
                                                >
                                                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                                                </span>
                                                <div className="min-w-0">
                                                    <span
                                                        className={`block text-[11px] font-semibold tracking-wider ${isActive ? "text-[#E9E4CF]" : "text-[#79A242]"
                                                            }`}
                                                    >
                                                        {service.number}
                                                    </span>
                                                    <span className="block truncate text-sm font-bold">
                                                        {service.title}
                                                    </span>
                                                </div>
                                            </div>
                                            <ArrowRight
                                                className={`h-4 w-4 shrink-0 transition-transform ${isActive
                                                    ? "translate-x-0.5 text-[#FAF5ED]"
                                                    : "text-[#694630] group-hover:translate-x-0.5"
                                                    }`}
                                            />
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>
                    </aside>

                    {/* Right Part: Scrollable Service Details */}
                    <div className="space-y-6 lg:col-span-7">
                        {services.map((service) => {
                            const Icon = service.icon;
                            const isActive = activeId === service.id;

                            return (
                                <motion.article
                                    key={service.id}
                                    ref={(el) => {
                                        detailRefs.current[service.id] = el;
                                    }}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.25 }}
                                    transition={{ duration: 0.45, ease: "easeOut" }}
                                    className={`rounded-2xl border p-6 transition-all duration-300 md:p-8 ${isActive
                                        ? "border-[#79A242] bg-white shadow-md"
                                        : "border-[#E8DFD3] bg-[#FBF8F3] shadow-xs"
                                        }`}
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-center gap-3.5">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E6E5C8] text-[#4A2E1B]">
                                                <Icon className="h-6 w-6" strokeWidth={1.8} />
                                            </div>
                                            <div>
                                                <span className="text-xs font-bold tracking-wider text-[#79A242]">
                                                    SERVICE {service.number}
                                                </span>
                                                <h3 className="font-serif text-2xl font-bold text-[#4A2E1B]">
                                                    {service.title}
                                                </h3>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="mt-3 text-sm font-semibold text-[#694630]">
                                        {service.tagline}
                                    </p>
                                    <p className="mt-2 text-sm leading-relaxed text-[#6B5444] md:text-base">
                                        {service.description}
                                    </p>

                                    <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                                        {service.highlights.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-center gap-2 rounded-xl bg-[#FAF5ED] px-3 py-2 text-xs font-medium text-[#4A2E1B]"
                                            >
                                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#79A242]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-6 flex items-center justify-between border-t border-[#E8DFD3] pt-4">
                                        <NavLink
                                            to={service.path}
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#694630] transition-colors hover:text-[#79A242]"
                                        >
                                            Explore {service.title}
                                            <ArrowRight className="h-4 w-4" />
                                        </NavLink>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Services;