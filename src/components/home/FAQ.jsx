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
        answer: "You can book an appointment online anytime using the Book Appointment button, or call us directly at (608) 555-0129 during clinic hours.",
    },
    {
        question: "Are walk-ins allowed?",
        answer: "Yes, we welcome walk-ins for urgent care, though scheduling ahead helps us minimize wait times and prepare for your pet's visit.",
    },
    {
        question: "What should I bring to my pet's first visit?",
        answer: "Please bring any previous vaccination or medical records, a list of current medications, and your pet's favorite treat to help them feel at ease.",
    },
];

function FAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    const toggle = (index) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <section className="relative bg-[#FAF5ED] px-6 py-16 md:py-24 overflow-hidden">
            {/* Subtle decorative paw print */}
            <div className="hidden lg:block absolute right-10 bottom-12 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-16 h-16 fill-[#E5D6C3] rotate-12" />
            </div>

            <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Left Column */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="lg:col-span-5"
                >
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#4A2E1B] leading-tight">
                        Frequently Asked Questions
                    </h2>
                    <p className="mt-2.5 text-sm md:text-base text-[#6B5444] mb-6">
                        Find quick answers to common questions.
                    </p>

                    <NavLink
                        to="/faq"
                        className="inline-flex items-center gap-2 border border-[#D6C7B5] bg-white/75 hover:bg-white text-[#4A2E1B] px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 shadow-xs"
                    >
                        <span>View All FAQs</span>
                        <ArrowRight className="w-4 h-4" />
                    </NavLink>
                </motion.div>

                {/* Right Column: Accordion */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
                    className="lg:col-span-7 space-y-3 relative z-10"
                >
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={faq.question}
                                className="rounded-xl bg-[#F3E9DC] border border-[#E8DBCA] overflow-hidden transition-colors duration-200 hover:bg-[#EFE2D1]"
                            >
                                <button
                                    type="button"
                                    onClick={() => toggle(index)}
                                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                                    aria-expanded={isOpen}
                                >
                                    <span className="text-sm md:text-base font-medium text-[#4A2E1B]">
                                        {faq.question}
                                    </span>
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#694630]">
                                        {isOpen ? (
                                            <Minus className="w-4 h-4" />
                                        ) : (
                                            <Plus className="w-4 h-4" />
                                        )}
                                    </span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-6 pb-4 text-sm text-[#6B5444] leading-relaxed">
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
