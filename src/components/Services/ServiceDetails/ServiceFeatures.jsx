
import { motion } from "framer-motion";
import { Check, PawPrint } from "lucide-react";

function ServiceFeatures({ service }) {
    return (
        <section className="bg-pawcare-cream py-16 md:py-24">
            <section className="relative overflow-hidden bg-pawcare-white py-16 md:py-24">


                <div className="hidden lg:block absolute left-25 top-20 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                    <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
                </div>
                <div className="hidden lg:block absolute right-25 top-25 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                    <PawPrint className="w-10 h-10 fill-[#E5D6C3] rotate-12" />
                </div>


                <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
                    {/* Keep your existing content here */}
                </div>
            </section>







            <div className="mx-auto max-w-7xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-14 max-w-2xl text-center"
                >
                    <div className="mb-5 flex items-center justify-center gap-3">
                        <span className="h-px w-9 bg-pawcare-olive" />
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-pawcare-olive">
                            What We Offer
                        </p>
                        <span className="h-px w-9 bg-pawcare-olive" />
                    </div>

                    <h2 className="text-3xl font-bold text-pawcare-brown md:text-5xl">
                        What's Included in
                        <span className="text-pawcare-olive"> This Service?</span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-pawcare-black/65">
                        Explore the key areas of care included in our {service.title.toLowerCase()} service.
                    </p>
                </motion.div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {service.highlights.map((highlight, index) => (
                        <motion.div
                            key={highlight}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45, delay: index * 0.1 }}
                            className="group rounded-3xl bg-pawcare-white p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >
                            <div className="mb-7 flex items-center justify-between">
                                <PawPrint
                                    size={25}
                                    className="text-pawcare-olive"
                                />
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pawcare-cream text-pawcare-brown transition-colors group-hover:bg-pawcare-olive group-hover:text-pawcare-white">
                                    <Check size={16} />
                                </span>
                            </div>

                            <h3 className="text-lg font-bold leading-snug text-pawcare-brown">
                                {highlight}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ServiceFeatures;
