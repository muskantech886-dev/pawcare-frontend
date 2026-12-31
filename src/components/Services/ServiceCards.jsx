
import { motion } from "framer-motion";
import { ArrowUpRight, PawPrint } from "lucide-react";
import { Link } from "react-router-dom";

import useServices from "../../hooks/useServices";

function ServiceCards() {
    const { services, loading, error } = useServices();

    return (
        <section
            id="services-list"
            className="bg-pawcare-cream py-20 md:py-28"
        >
            <div className="mx-auto max-w-7xl px-6">
                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
                >
                    <div className="max-w-2xl">
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-9 bg-pawcare-olive" />
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pawcare-olive">
                                What We Do
                            </p>
                        </div>

                        <h2 className="text-4xl font-bold leading-tight text-pawcare-brown md:text-5xl">
                            A World of Care,
                            <span className="block font-serif font-medium italic text-pawcare-olive">
                                Under One Roof.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-md text-sm leading-relaxed text-pawcare-black/65 md:text-base">
                        From everyday wellness to specialized attention,
                        explore our range of services created with your
                        pet's comfort and happiness in mind.
                    </p>
                </motion.div>

                {/* Loading State */}
                {loading && (
                    <p className="py-10 text-center text-pawcare-brown">
                        Loading services...
                    </p>
                )}

                {/* Error State */}
                {error && (
                    <p className="py-10 text-center text-red-600">
                        Unable to load services. Please try again later.
                    </p>
                )}

                {/* Empty State */}
                {!loading && !error && services.length === 0 && (
                    <p className="py-10 text-center text-pawcare-brown">
                        No services are currently available.
                    </p>
                )}

                {/* Service Cards */}
                {!loading && !error && services.length > 0 && (
                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((service, index) => (
                            <motion.article
                                key={service.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.12 }}
                                transition={{
                                    duration: 0.55,
                                    delay: (index % 3) * 0.1,
                                }}
                                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-pawcare-brown/10 bg-pawcare-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                            >
                                {/* Image */}
                                <div className="relative h-60 overflow-hidden sm:h-64">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-pawcare-black/65 via-transparent to-transparent" />

                                    <span className="absolute left-5 top-5 rounded-full bg-pawcare-white/95 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-pawcare-brown">
                                        {service.category}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="flex flex-1 flex-col p-7 sm:p-8">
                                    <h3 className="text-xl font-bold leading-snug text-pawcare-brown sm:text-2xl">
                                        {service.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-pawcare-black/65">
                                        {service.shortDescription}
                                    </p>

                                    <div className="my-7 border-t border-pawcare-gray/50 pt-6">
                                        <p className="mb-4 text-xs font-bold uppercase tracking-wider text-pawcare-brown">
                                            What to expect
                                        </p>

                                        <ul className="space-y-3">
                                            {service.highlights.map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-start gap-3 text-sm text-pawcare-black/65"
                                                >
                                                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-pawcare-olive" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <Link
                                        to={`/services/${service.slug}`}
                                        className="mt-auto flex items-center justify-between border-t border-pawcare-gray/50 pt-5 text-sm font-semibold text-pawcare-brown transition-colors hover:text-pawcare-olive"
                                    >
                                        <span>Explore This Service</span>

                                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pawcare-cream transition-all duration-300 group-hover:bg-pawcare-olive group-hover:text-pawcare-white">
                                            <ArrowUpRight size={18} />
                                        </span>
                                    </Link>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                )}

                {/* Bottom CTA */}
                <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl border border-pawcare-brown/10 bg-pawcare-white/70 p-6 text-center sm:flex-row sm:text-left md:p-8">
                    <div className="flex flex-col items-center gap-4 sm:flex-row">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pawcare-olive/10">
                            <PawPrint size={22} className="text-pawcare-olive" />
                        </div>

                        <div>
                            <h3 className="font-bold text-pawcare-brown">
                                Not sure what your pet needs?
                            </h3>
                            <p className="mt-1 text-sm text-pawcare-black/60">
                                Our team can help you find the right place to start.
                            </p>
                        </div>
                    </div>

                    <Link
                        to="/contact"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-pawcare-brown px-6 py-3 text-sm font-semibold text-pawcare-white transition-all duration-300 hover:bg-pawcare-olive"
                    >
                        Talk to Our Team
                        <ArrowUpRight size={17} />
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default ServiceCards;
