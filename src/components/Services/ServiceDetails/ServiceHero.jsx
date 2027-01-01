
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Heart, PawPrint } from "lucide-react";
import { Link } from "react-router-dom";

function ServiceHero({ service }) {
    return (
        <section className="relative overflow-hidden bg-pawcare-cream py-16 md:py-24">

            <div className="hidden lg:block absolute left-25 top-20 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>
            <div className="hidden lg:block absolute left-80 bottom-2 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-20 h-20 fill-[#E5D6C3] rotate-12" />
            </div>



            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <Link
                        to="/services"
                        className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-pawcare-brown transition hover:text-pawcare-olive"
                    >
                        <ArrowLeft size={17} />
                        All Services
                    </Link>

                    <div className="mb-5 flex items-center gap-3">
                        <span className="h-px w-9 bg-pawcare-olive" />

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-pawcare-olive">
                            {service.duration || ""}
                        </p>
                    </div>

                    <h1 className="text-4xl font-bold leading-tight text-pawcare-brown md:text-6xl">
                        {service.title}
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-8 text-pawcare-black/65 md:text-lg">
                        {service.shortDescription}
                    </p>

                    <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="group mt-9 inline-flex items-center gap-3 rounded-full bg-pawcare-brown px-7 py-4 font-semibold text-pawcare-white transition-all duration-300 hover:bg-pawcare-olive"
                    >
                        Enquire About This Service

                        <ArrowUpRight
                            size={19}
                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </Link>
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
                        src={service.image}
                        alt={service.title}
                        className="relative h-[350px] w-full rounded-[2rem] object-cover shadow-xl md:h-[480px]"
                    />

                    <div className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full bg-pawcare-white px-5 py-3 shadow-lg">
                        <Heart
                            size={17}
                            className="text-pawcare-olive"
                        />

                        <span className="text-sm font-semibold text-pawcare-brown">
                            Care with Love
                        </span>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

export default ServiceHero;
