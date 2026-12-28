
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { PawPrint, ArrowRight } from "lucide-react";

const vets = [
    {
        name: "Dr. Sarah Patel",
        role: "Veterinarian",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
    },
    {
        name: "Dr. Rahul Mehta",
        role: "Veterinarian",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
    },
    {
        name: "Dr. Priya Sharma",
        role: "Veterinarian",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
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
    hidden: { opacity: 0, y: 18 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.45,
            ease: "easeOut",
        },
    },
};

function Veterinarians() {
    return (
        <section className="relative overflow-hidden bg-[#FAF5ED] px-6 py-16 md:py-20">

            {/* Paw Prints */}
            <PawPrint
                className="pointer-events-none absolute left-[8%] top-8 h-10 w-10 rotate-[-20deg] text-[#694630] opacity-20"
                fill="#694630"
                stroke="#694630"
            />

            <PawPrint
                className="pointer-events-none absolute right-[8%] top-10 h-12 w-12 rotate-[20deg] text-[#694630] opacity-20"
                fill="#694630"
                stroke="#694630"
            />

            <div className="relative z-10 mx-auto max-w-5xl">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                        duration: 0.5,
                        ease: "easeOut",
                    }}
                    className="mb-10 text-center"
                >
                    <h2 className="font-serif text-3xl font-bold text-[#4A2E1B] md:text-4xl">
                        Meet Our Veterinary Team
                    </h2>

                    <p className="mt-1.5 text-sm text-[#6B5444] md:text-base">
                        Dedicated professionals, passionate about pet care.
                    </p>
                </motion.div>

                {/* Team Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 gap-7 sm:grid-cols-3"
                >
                    {vets.map((vet) => (
                        <motion.div
                            key={vet.name}
                            variants={cardVariants}
                            whileHover={{ y: -4 }}
                            transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 22,
                            }}
                            className="group text-center"
                        >
                            {/* Image */}
                            <div className="aspect-[4/3.6] overflow-hidden rounded-2xl bg-[#E5DFD7] shadow-xs">
                                <img
                                    src={vet.image}
                                    alt={vet.name}
                                    loading="lazy"
                                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Details */}
                            <h3 className="mt-3 text-sm font-bold text-[#4A2E1B]">
                                {vet.name}
                            </h3>

                            <p className="mt-0.5 text-xs text-[#7A6352]">
                                {vet.role}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* View All Vets Button */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5 }}
                    className="mt-10 flex justify-center"
                >
                    <NavLink
                        to="/vets"
                        className="group inline-flex items-center gap-2 rounded-full bg-[#694630] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#79A242] hover:shadow-md"
                    >
                        View All Vets

                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </NavLink>
                </motion.div>

            </div>
        </section>
    );
}

export default Veterinarians;
