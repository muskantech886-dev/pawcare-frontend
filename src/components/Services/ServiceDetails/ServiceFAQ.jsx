
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, PawPrint } from "lucide-react";

const commonFAQs = [
    {
        question: "How do I book this service?",
        answer:
            "You can contact our team through the enquiry section on our website. Our team will guide you through the next steps.",
    },
    {
        question: "Can I discuss my pet's specific needs before booking?",
        answer:
            "Absolutely. We encourage pet parents to discuss their companion's needs and concerns with our team before proceeding.",
    },
    {
        question: "What should I bring for my appointment?",
        answer:
            "Please bring any relevant information about your pet, including previous health records or other details related to the service.",
    },
    {
        question: "Is this service suitable for every pet?",
        answer:
            "Every pet has individual needs. Contact our team to discuss your pet's situation and understand whether this service is appropriate.",
    },
];

function ServiceFAQ({ service }) {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="relative overflow-hidden bg-pawcare-white py-16 md:py-24">

            {/* Decorative Paw Prints */}
            <PawPrint className="pointer-events-none absolute right-[5%] top-8 h-20 w-20 rotate-[-25deg] text-pawcare-olive/10" />

            <PawPrint className="pointer-events-none absolute bottom-10 left-[3%] h-16 w-16 rotate-12 text-pawcare-brown/10" />

            <PawPrint className="pointer-events-none absolute top-20 left-[45%] h-10 w-10 rotate-[-15deg] text-pawcare-olive/10" />


            {/* <PawPrint className="pointer-events-none absolute bottom-20 right-[45%] h-10 w-10 rotate-[-15deg] text-pawcare-olive/10" /> */}

            <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="mb-5 flex items-center gap-3">
                        <span className="h-px w-9 bg-pawcare-olive" />

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-pawcare-olive">
                            Got Questions?
                        </p>
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-pawcare-brown md:text-5xl">
                        Frequently Asked
                        <span className="text-pawcare-olive">
                            {" "}Questions.
                        </span>
                    </h2>

                    <p className="mt-6 max-w-md text-base leading-8 text-pawcare-black/65">
                        Have questions about our{" "}
                        {service.title.toLowerCase()} service?
                        Find helpful answers below or reach out to our team.
                    </p>

                    {/* Small Paw Decoration */}
                    <div className="mt-8 flex items-center gap-3 text-pawcare-olive/50">
                        <PawPrint size={22} />
                        <span className="text-sm font-medium">
                            Because every pet deserves the best care.
                        </span>
                    </div>
                </motion.div>

                {/* FAQ Accordion */}
                <motion.div
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="space-y-4"
                >
                    {commonFAQs.map((faq, index) => {
                        const isOpen = activeIndex === index;

                        return (
                            <div
                                key={faq.question}
                                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${isOpen
                                    ? "border-pawcare-olive/50 bg-pawcare-cream/30"
                                    : "border-pawcare-gray/60 bg-pawcare-white"
                                    }`}
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        setActiveIndex(isOpen ? -1 : index)
                                    }
                                    aria-expanded={isOpen}
                                    className="flex w-full items-center justify-between gap-5 p-5 text-left"
                                >
                                    <span className="font-semibold text-pawcare-brown">
                                        {faq.question}
                                    </span>

                                    <ChevronDown
                                        size={20}
                                        className={`shrink-0 text-pawcare-olive transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                <div
                                    className={`grid transition-all duration-300 ${isOpen
                                        ? "grid-rows-[1fr] opacity-100"
                                        : "grid-rows-[0fr] opacity-0"
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="px-5 pb-5 text-sm leading-7 text-pawcare-black/65">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}

export default ServiceFAQ;
