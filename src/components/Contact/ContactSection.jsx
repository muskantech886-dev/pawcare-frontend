
import { motion } from "framer-motion";
import {
    MapPin,
    Phone,
    Mail,
    Clock3,
    ArrowUpRight,
    Navigation,
    PawPrint,
} from "lucide-react";

const contactDetails = [
    {
        icon: MapPin,
        title: "Our Location",
        value: "Your clinic address will appear here.",
        href: null,
    },
    {
        icon: Phone,
        title: "Give Us a Call",
        value: "+1 (000) 000-0000",
        href: "tel:+10000000000",
    },
    {
        icon: Mail,
        title: "Drop Us an Email",
        value: "info@pawcare.com",
        href: "mailto:info@pawcare.com",
    },
    {
        icon: Clock3,
        title: "Opening Hours",
        value: "Monday – Saturday\n9:00 AM – 6:00 PM",
        href: null,
    },
];

const mapLocation = ""; // Add the actual clinic address here.

function ContactSection() {
    const mapUrl = mapLocation
        ? `https://maps.google.com/maps?q=${encodeURIComponent(mapLocation)}&output=embed`
        : null;

    return (
        <section id=" contact-details" className="bg-pawcare-cream relative py-20 md:py-28">

            <div className="hidden lg:block absolute right-40 top-50 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-16 h-16 fill-[#E5D6C3] rotate-12" />
            </div>
            <div className="hidden lg:block absolute right-20 top-15 -translate-y-1/2 text-[#E5D6C3] opacity-70 pointer-events-none">
                <PawPrint className="w-16 h-16 fill-[#E5D6C3] rotate-12" />
            </div>

            <div className="mx-auto max-w-7xl px-6">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-14 max-w-2xl"
                >
                    <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-pawcare-olive">
                        <span className="h-px w-8 bg-pawcare-olive" />
                        Let's Connect
                    </p>

                    <h2 className="mb-5 text-3xl font-bold leading-tight text-pawcare-brown md:text-5xl">
                        We're Just a Call <br className="hidden sm:block" />
                        <span className="font-serif italic text-pawcare-olive">
                            Away.
                        </span>
                    </h2>

                    <p className="max-w-xl text-base leading-relaxed text-pawcare-black/65 md:text-lg">
                        Whether it's a quick question or a visit for your
                        furry friend, we're always glad to hear from you.
                        Come say hello!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 gap-7 lg:grid-cols-5">

                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative overflow-hidden rounded-3xl bg-pawcare-brown p-8 text-pawcare-white md:p-10 lg:col-span-2"
                    >
                        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-pawcare-cream/10" />
                        <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-pawcare-cream/10" />

                        <div className="relative">
                            <span className="mb-5 inline-block rounded-full border border-pawcare-cream/20 bg-pawcare-cream/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-pawcare-cream">
                                Contact Details
                            </span>

                            <h3 className="mb-3 text-2xl font-bold md:text-3xl">
                                We'd Love to Meet You.
                            </h3>

                            <p className="mb-9 text-sm leading-relaxed text-pawcare-white/65">
                                Get in touch with our team. We're here to
                                make every step of your pet's care easier.
                            </p>

                            <div className="space-y-7">
                                {contactDetails.map((item, index) => {
                                    const Icon = item.icon;

                                    return (
                                        <motion.div
                                            key={item.title}
                                            initial={{ opacity: 0, y: 15 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{
                                                duration: 0.5,
                                                delay: index * 0.1,
                                            }}
                                            className="flex gap-4"
                                        >
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pawcare-cream/10 text-pawcare-cream">
                                                <Icon size={21} strokeWidth={1.7} />
                                            </div>

                                            <div className="min-w-0 pt-0.5">
                                                <h4 className="mb-1 font-semibold text-pawcare-cream">
                                                    {item.title}
                                                </h4>

                                                {item.href ? (
                                                    <a
                                                        href={item.href}
                                                        className="whitespace-pre-line text-sm leading-relaxed text-pawcare-white/70 transition-colors hover:text-pawcare-cream"
                                                    >
                                                        {item.value}
                                                    </a>
                                                ) : (
                                                    <p className="whitespace-pre-line text-sm leading-relaxed text-pawcare-white/70">
                                                        {item.value}
                                                    </p>
                                                )}
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            <div className="mt-10 border-t border-pawcare-white/15 pt-7">
                                <p className="text-sm text-pawcare-white/60">
                                    Your pet's well-being is always worth the journey.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Google Map */}
                    <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="flex min-h-[420px] flex-col overflow-hidden rounded-3xl border border-pawcare-gray/60 bg-pawcare-white p-3 shadow-sm lg:col-span-3"
                    >
                        <div className="flex items-center justify-between gap-4 px-4 py-4">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pawcare-olive">
                                    Find Us Here
                                </p>
                                <h3 className="mt-1 text-xl font-bold text-pawcare-brown">
                                    Come Visit PAWCARE
                                </h3>
                            </div>

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pawcare-cream text-pawcare-brown">
                                <MapPin size={21} />
                            </div>
                        </div>

                        <div className="relative min-h-[330px] flex-1 overflow-hidden rounded-2xl bg-pawcare-cream">
                            {mapUrl ? (
                                <iframe
                                    title="PAWCARE Clinic Location"
                                    src={mapUrl}
                                    width="100%"
                                    height="100%"
                                    style={{
                                        border: 0,
                                        position: "absolute",
                                        inset: 0,
                                    }}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    allowFullScreen
                                />
                            ) : (
                                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-pawcare-white text-pawcare-olive shadow-sm">
                                        <MapPin size={30} />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold text-pawcare-brown">
                                        Our Location
                                    </h4>
                                    <p className="max-w-xs text-sm leading-relaxed text-pawcare-black/60">
                                        Add your clinic's address to display
                                        its location on the map.
                                    </p>
                                </div>
                            )}
                        </div>

                        {mapLocation && (
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapLocation)}`}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-pawcare-cream px-5 py-4 text-sm font-semibold text-pawcare-brown transition-colors hover:bg-pawcare-olive hover:text-pawcare-white"
                            >
                                <Navigation size={17} />
                                Get Directions
                                <ArrowUpRight size={16} />
                            </a>
                        )}
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

export default ContactSection;
