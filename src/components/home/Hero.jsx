
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PawPrint } from "lucide-react";

const slides = [
    {
        id: 1,
        image: "/hero/heroimage.png",
        mobileImage: "/hero/mobilehero1.png",
        alt: "Veterinarian caring for a golden retriever",
    },
    {
        id: 2,
        image: "/hero/herosection2.png",
        mobileImage: "/hero/mobilehero2.png",
        alt: "Happy dog receiving pet care",
    },
    {
        id: 3,
        image: "/hero/herosection3.png",
        mobileImage: "/hero/mobilehero3.png",
        alt: "Dogs enjoying their time together",
    },
    {
        id: 4,
        image: "/hero/herosection4.png",
        mobileImage: "/hero/mobilehero4.png",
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
            <section className="relative w-full h-[580px] sm:h-[520px] lg:h-[600px] overflow-hidden bg-[#E9E4CF]">

                <AnimatePresence mode="wait">
                    <motion.div
                        key={slides[activeIndex].id}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                            opacity: { duration: 0.8 },
                            scale: { duration: 5, ease: "linear" },
                        }}
                        className="absolute inset-0"
                    >
                        <picture>
                            <source
                                media="(max-width: 767px)"
                                srcSet={slides[activeIndex].mobileImage}
                            />

                            <img
                                src={slides[activeIndex].image}
                                alt={slides[activeIndex].alt}
                                className="w-full h-full object-cover"
                            />
                        </picture>
                    </motion.div>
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
                                    <PawPrint className="w-4 h-4 text-pawcare-white" />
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
