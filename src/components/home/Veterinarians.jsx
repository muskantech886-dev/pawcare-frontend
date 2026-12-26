import { motion } from "framer-motion";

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
        transition: { duration: 0.45, ease: "easeOut" },
    },
};

function Veterinarians() {
    return (
        <section className="bg-[#FAF5ED] px-6 py-16 md:py-20">
            <div className="mx-auto max-w-5xl">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="mb-10 text-center"
                >
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#4A2E1B]">
                        Meet Our Veterinary Team
                    </h2>
                    <p className="mt-1.5 text-sm md:text-base text-[#6B5444]">
                        Dedicated professionals, passionate about pet care.
                    </p>
                </motion.div>

                {/* Team Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-7"
                >
                    {vets.map((vet) => (
                        <motion.div
                            key={vet.name}
                            variants={cardVariants}
                            whileHover={{ y: -4 }}
                            transition={{ type: "spring", stiffness: 300, damping: 22 }}
                            className="group text-center"
                        >
                            <div className="rounded-2xl overflow-hidden bg-[#E5DFD7] shadow-xs aspect-[4/3.6]">
                                <img
                                    src={vet.image}
                                    alt={vet.name}
                                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <h3 className="mt-3 text-sm font-bold text-[#4A2E1B]">
                                {vet.name}
                            </h3>
                            <p className="text-xs text-[#7A6352] mt-0.5">
                                {vet.role}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

export default Veterinarians;
