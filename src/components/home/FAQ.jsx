
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
import { Plus, Minus, ArrowRight, PawPrint } from "lucide-react";

const faqs = [
    {
        question: "What services does PAWCARE offer?",
        answer: "We offer comprehensive veterinary care, gentle grooming, preventive wellness checkups, vaccinations, and personalized attention for dogs and cats.",
    },
    {
        question: "How do I book an appointment?",
        answer: "You can book an appointment online anytime using the Book Appointment button, or call us directly during clinic hours.",
    },
    {
        question: "Are walk-ins allowed?",
        answer: "Yes, we welcome walk-ins for urgent care. However, scheduling ahead helps us minimize waiting times and prepare for your pet's visit.",
    },
    {
        question: "What should I bring to my pet's first visit?",
        answer: "Please bring previous vaccination or medical records, a list of current medications, and your pet's favorite treat to help them feel comfortable.",
    },
];

function FAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    const toggle = (index) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <section className="relative overflow-hidden bg-[#FAF5ED] px-6 py-16 md:py-24">

            {/* Decorative Filled Paw Prints */}

            <div className="pointer-events-none absolute left-[5%] top-10 opacity-20">
                <PawPrint className="h-10 w-10 rotate-12 text-[#694630]" fill="#694630" stroke="#694630" />
            </div>

            <div className="pointer-events-none absolute right-[8%] top-16 opacity-20">
                <PawPrint className="h-8 w-8 -rotate-12 text-[#694630]" fill="#694630" stroke="#694630" />
            </div>



            <div className="pointer-events-none absolute bottom-30 left-[25%] opacity-20">
                <PawPrint className="h-9 w-9 -rotate-12 text-[#694630]" fill="#694630" stroke="#694630" />
            </div>

            <div className="pointer-events-none absolute bottom-12 right-10 opacity-20">
                <PawPrint className="h-16 w-16 rotate-12 text-[#694630]" fill="#694630" stroke="#694630" />
            </div>

            {/* Additional Paw Prints */}

            <div className="pointer-events-none absolute right-[30%] bottom-8 opacity-20">
                <PawPrint className="h-10 w-10 rotate-45 text-[#694630]" fill="#694630" stroke="#694630" />
            </div>

            <div className="pointer-events-none absolute right-[3%] top-[48%] opacity-15">
                <PawPrint className="h-9 w-9 -rotate-12 text-[#694630]" fill="#694630" stroke="#694630" />
            </div>

            {/* Main Content */}

            <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">

                {/* Left Column */}

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="lg:col-span-5"
                >
                    <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-[#79A242]">
                        Got Questions?
                    </span>

                    <h2 className="font-serif text-3xl font-bold leading-tight text-[#4A2E1B] md:text-4xl">
                        Frequently Asked Questions
                    </h2>

                    <p className="mt-4 max-w-md text-sm leading-7 text-[#6B5444] md:text-base">
                        Find quick answers to common questions about our
                        pet care services, appointments, and wellness.
                    </p>

                    {/* View All FAQs */}

                    <NavLink
                        to="/faq"
                        className=" group mt-7 inline-flex items-center gap-2 rounded-full border border-[#D6C7B5] bg-white px-6 py-3 text-sm font-semibold text-[#694630] shadow-sm transition-all duration-300 hover:border-[#694630] hover:bg-[#694630] hover:text-white"
                    >
                        View All FAQs
                        <ArrowRight className="h-4 w-4  transition-transform duration-300 group-hover:translate-x-1" />
                    </NavLink>
                </motion.div>

                {/* Right Column - FAQ Accordion */}

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="relative z-10 space-y-4 lg:col-span-7"
                >
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <div
                                key={faq.question}
                                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${isOpen
                                    ? "border-[#D6C2A9] bg-white shadow-md"
                                    : "border-[#E8DBCA] bg-[#F3E9DC] hover:bg-white/80"
                                    }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => toggle(index)}
                                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-7"
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-answer-${index}`}
                                    id={`faq-question-${index}`}
                                >
                                    <span className="text-sm font-semibold leading-6 text-[#4A2E1B] md:text-base">
                                        {faq.question}
                                    </span>

                                    <span
                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen
                                            ? "bg-[#694630] text-white"
                                            : "bg-[#E9E0D5] text-[#694630]"
                                            }`}
                                    >
                                        {isOpen ? (
                                            <Minus className="h-4 w-4" />
                                        ) : (
                                            <Plus className="h-4 w-4" />
                                        )}
                                    </span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            id={`faq-answer-${index}`}
                                            role="region"
                                            aria-labelledby={`faq-question-${index}`}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{
                                                height: { duration: 0.3 },
                                                opacity: { duration: 0.2 },
                                            }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-5 pb-6 text-sm leading-7 text-[#6B5444] md:px-7">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}

export default FAQ;
