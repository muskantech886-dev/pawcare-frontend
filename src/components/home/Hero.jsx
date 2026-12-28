
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PawPrint } from "lucide-react";

const slides = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=2000&q=90",
        alt: "Veterinarian caring for a golden retriever",
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=2000&q=90",
        alt: "Happy dog receiving pet care",
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=2000&q=90",
        alt: "Dogs enjoying their time together",
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=2000&q=90",
        alt: "Golden retriever",
    },
];

function Hero() {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <section className="relative w-full h-[420px] sm:h-[520px] lg:h-[600px] overflow-hidden bg-[#E9E4CF]">

                <AnimatePresence mode="wait">
                    <motion.img
                        key={slides[activeIndex].id}
                        src={slides[activeIndex].image}
                        alt={slides[activeIndex].alt}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                            opacity: { duration: 0.8 },
                            scale: { duration: 5, ease: "linear" },
                        }}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </AnimatePresence>

                {/* Pagination */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
                    {slides.map((slide, index) => (
                        <button
                            key={slide.id}
                            onClick={() => setActiveIndex(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={activeIndex === index}
                            className={`h-2.5 rounded-full transition-all duration-300 ${activeIndex === index
                                ? "w-7 bg-white"
                                : "w-2.5 bg-white/60 hover:bg-white"
                                }`}
                        />
                    ))}
                </div>
            </section>

            {/* PAWCARE Highlights Strip */}
            <div className="w-full bg-pawcare-olive overflow-hidden py-4">
                <motion.div
                    className="flex w-max items-center gap-12"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        duration: 30,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                >
                    {[...Array(2)].map((_, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-12"
                        >
                            {[
                                "COMPASSIONATE PET CARE",
                                "EXPERIENCED VETERINARIANS",
                                "PROFESSIONAL GROOMING",
                                "PET HEALTH & WELLNESS",
                                "PERSONALIZED ATTENTION",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-3 whitespace-nowrap"
                                >
                                    <PawPrint
                                        className="w-4 h-4 text-pawcare-white"
                                    />
                                    <span className="text-white text-xs font-semibold tracking-wider">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ))}
                </motion.div>
            </div>
        </>
    );
}

export default Hero;
