
import { motion } from "framer-motion";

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
        <section className="bg-white py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-6">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="text-center max-w-2xl mx-auto mb-14"
                >
                    <p className="text-pawcare-olive font-semibold uppercase tracking-[0.2em] mb-4">
                        Happy Pet Parents
                    </p>

                    <h2 className="text-3xl md:text-5xl font-bold text-pawcare-brown mb-5">
                        What Pet Parents Say
                    </h2>

                    <p className="text-pawcare-black/70 text-base md:text-lg leading-relaxed">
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
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >

                    {testimonials.map((testimonial) => (
                        <motion.div
                            key={testimonial.name}
                            variants={cardVariants}
                            whileHover={{ y: -6 }}
                            transition={{ type: "spring", stiffness: 300, damping: 22 }}
                            className="bg-pawcare-cream p-8 rounded-2xl hover:shadow-lg transition-shadow duration-300"
                        >

                            {/* Stars */}
                            <div className="text-yellow-600 text-xl mb-5">
                                ★★★★★
                            </div>

                            {/* Review */}
                            <p className="text-pawcare-black/80 leading-relaxed mb-8">
                                "{testimonial.review}"
                            </p>

                            {/* Customer Details */}
                            <div className="border-t border-pawcare-gray pt-5">
                                <h3 className="text-lg font-bold text-pawcare-brown">
                                    {testimonial.name}
                                </h3>

                                <p className="text-pawcare-olive text-sm font-medium mt-1">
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
