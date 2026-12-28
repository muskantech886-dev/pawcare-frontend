
import { motion } from "framer-motion";
import { PawPrint } from "lucide-react";

const testimonials = [
    {
        name: "Priya Sharma",
        pet: "Pet parent of Bruno",
        review:
            "The team at PAWCARE is so caring and supportive. They made Bruno feel comfortable throughout his visit. Highly recommended!",
    },
    {
        name: "Rahul Mehta",
        pet: "Pet parent of Max",
        review:
            "I really appreciate the attention and care given to Max. The experience was smooth, friendly, and reassuring.",
    },
    {
        name: "Ananya Verma",
        pet: "Pet parent of Bella",
        review:
            "PAWCARE made us feel like family. Their genuine love for animals gives me confidence every time I visit.",
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: "easeOut" },
    },
};

function Testimonials() {
    return (
        <section className="relative overflow-hidden bg-white py-20 md:py-28">

            {/* Decorative Filled Paw Prints */}
            <div className="pointer-events-none absolute left-[5%] top-12 opacity-20">
                <PawPrint
                    className="h-10 w-10 rotate-12 text-[#694630]"
                    fill="#694630"
                    stroke="#694630"
                />
            </div>

            <div className="pointer-events-none absolute right-[16%] top-16 opacity-15">
                <PawPrint
                    className="h-8 w-8 -rotate-12 text-[#694630]"
                    fill="#694630"
                    stroke="#694630"
                />
            </div>

            <div className="pointer-events-none absolute left-[2%] top-[55%] opacity-15">
                <PawPrint
                    className="h-12 w-12 rotate-45 text-[#694630]"
                    fill="#694630"
                    stroke="#694630"
                />
            </div>

            <div className="pointer-events-none absolute right-[3%] top-[60%] opacity-20">
                <PawPrint
                    className="h-10 w-10 -rotate-12 text-[#694630]"
                    fill="#694630"
                    stroke="#694630"
                />
            </div>



            {/* Main Content */}
            <div className="relative z-10 mx-auto max-w-7xl px-6">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="mx-auto mb-14 max-w-2xl text-center"
                >
                    <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-pawcare-olive">
                        Happy Pet Parents
                    </p>

                    <h2 className="mb-5 text-3xl font-bold text-pawcare-brown md:text-5xl">
                        What Pet Parents Say
                    </h2>

                    <p className="text-base leading-relaxed text-pawcare-black/70 md:text-lg">
                        Nothing makes us happier than seeing pets healthy and
                        their families smiling. Here's what pet parents say.
                    </p>
                </motion.div>

                {/* Testimonial Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 gap-8 md:grid-cols-3"
                >
                    {testimonials.map((testimonial) => (
                        <motion.div
                            key={testimonial.name}
                            variants={cardVariants}
                            whileHover={{ y: -6 }}
                            transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 22,
                            }}
                            className="rounded-2xl bg-pawcare-cream p-8 shadow-sm transition-shadow duration-300 hover:shadow-lg"
                        >

                            {/* Stars */}
                            <div className="mb-5 text-xl text-yellow-600">
                                ★★★★★
                            </div>

                            {/* Review */}
                            <p className="mb-8 leading-relaxed text-pawcare-black/80">
                                "{testimonial.review}"
                            </p>

                            {/* Customer Details */}
                            <div className="border-t border-pawcare-gray pt-5">
                                <h3 className="text-lg font-bold text-pawcare-brown">
                                    {testimonial.name}
                                </h3>

                                <p className="mt-1 text-sm font-medium text-pawcare-olive">
                                    {testimonial.pet}
                                </p>
                            </div>

                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}

export default Testimonials;
