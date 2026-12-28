
import { motion } from "framer-motion";
import { ArrowDown, MessageCircle, Phone } from "lucide-react";

function ContactHero() {
    return (
        <section
            className="relative isolate flex min-h-[500px] items-center justify-center overflow-hidden bg-pawcare-brown px-6 py-28 md:min-h-[560px] md:py-36"
            style={{
                backgroundImage: `
                    linear-gradient(
                        110deg,
                        rgba(23, 23, 23, 0.88),
                        rgba(105, 70, 48, 0.72),
                        rgba(23, 23, 23, 0.82)
                    ),
                    url('/contacthero.webp')
                `,
                backgroundPosition: "center",
                backgroundSize: "cover",
            }}
        >
            {/* Subtle decorative overlay */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-pawcare-black/20" />

            <div className="mx-auto w-full max-w-5xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-pawcare-olive/40 bg-pawcare-olive/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-pawcare-cream backdrop-blur-sm">
                        <span className="h-2 w-2 rounded-full bg-pawcare-olive" />
                        We're always happy to help
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="mb-6 text-4xl font-bold leading-[1.12] tracking-tight text-pawcare-white sm:text-5xl md:text-7xl"
                >
                    We'd Love to{" "}
                    <span className="font-serif italic text-pawcare-olive">
                        Hear
                    </span>
                    <br className="hidden sm:block" /> from You.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-pawcare-white/75 md:text-lg"
                >
                    Whether you have a question, need a little guidance,
                    or want to arrange a visit, we're here to make things
                    easier for you and your furry family.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex flex-col items-center justify-center gap-4 sm:flex-row"
                >
                    <a
                        href="#contact-details"
                        className="group inline-flex min-w-[175px] items-center justify-center gap-3 rounded-full bg-pawcare-olive px-7 py-4 font-semibold text-pawcare-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-pawcare-olive/20"
                    >
                        <Phone size={18} />
                        Get in Touch
                    </a>

                    <a
                        href="#contact-details"
                        className="inline-flex min-w-[175px] items-center justify-center gap-3 rounded-full border border-pawcare-white/35 bg-pawcare-white/5 px-7 py-4 font-semibold text-pawcare-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-pawcare-white/15"
                    >
                        <MessageCircle size={18} />
                        Contact Our Team
                    </a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="mt-14 flex items-center justify-center gap-2 text-sm text-pawcare-white/55"
                >
                    <ArrowDown size={15} />
                    <span>We'd love to hear from you</span>
                </motion.div>
            </div>
        </section>
    );
}

export default ContactHero;
