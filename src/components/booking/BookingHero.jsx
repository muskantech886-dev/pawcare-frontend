
import { motion } from "framer-motion";
import { ArrowDown, Heart, PawPrint } from "lucide-react";

function BookingHero() {
    const scrollToForm = () => {
        document.getElementById("appointment-form")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <section className="relative overflow-hidden bg-pawcare-cream py-16 md:py-24">



            <div className="hidden lg:block absolute left-25 top-15 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>

            <div className="hidden lg:block absolute left-85 bottom-10 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>

            <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="mb-6 flex items-center gap-3">
                        <span className="h-px w-9 bg-pawcare-olive" />
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-pawcare-olive">
                            We're Here for Your Pets
                        </p>
                    </div>

                    <h1 className="text-4xl font-bold leading-tight text-pawcare-brown md:text-6xl">
                        Every Pet Deserves
                        <span className="block font-serif font-medium italic text-pawcare-olive">
                            Exceptional Care.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-8 text-pawcare-black/65 md:text-lg">
                        Your companion's wellbeing matters to us. Book an appointment
                        and let our team help you give your pet the attention and care
                        they deserve.
                    </p>

                    <button
                        type="button"
                        onClick={scrollToForm}
                        className="group mt-9 inline-flex items-center gap-3 rounded-full bg-pawcare-brown px-7 py-4 font-semibold text-pawcare-white transition-all duration-300 hover:bg-pawcare-olive"
                    >
                        Book an Appointment
                        <ArrowDown
                            size={19}
                            className="transition-transform group-hover:translate-y-1"
                        />
                    </button>

                    <div className="mt-10 flex items-center gap-3 text-sm font-medium text-pawcare-brown">
                        <Heart size={18} className="text-pawcare-olive" />
                        <span>Thoughtful care for every companion.</span>
                    </div>
                </motion.div>

                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="relative"
                >
                    <div className="absolute -bottom-5 -left-5 h-full w-full rounded-[2rem] bg-pawcare-olive/20" />

                    <img
                        src="/service4.png"
                        alt="Pet receiving thoughtful care"
                        className="relative h-[350px] w-full rounded-[2rem] object-cover shadow-xl md:h-[480px]"
                    />

                    <div className="absolute bottom-5 right-5 flex items-center gap-3 rounded-2xl bg-pawcare-white px-5 py-4 shadow-lg">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pawcare-cream text-pawcare-olive">
                            <PawPrint size={21} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-pawcare-brown">
                                Care with Love
                            </p>
                            <p className="text-xs text-pawcare-black/60">
                                Your pet comes first
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default BookingHero;
