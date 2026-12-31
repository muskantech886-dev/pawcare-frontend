
import { useState } from "react";
import { motion } from "framer-motion";
import {
    PawPrint,
    UserRound,
    Mail,
    Phone,
    MessageSquare,
    Send,
    CheckCircle2,
} from "lucide-react";

const initialForm = {
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
};

function ContactForm() {
    const [formData, setFormData] = useState(initialForm);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Frontend only: connect your API/email service later.
        console.log("Contact form submitted:", formData);
    };

    const inputClass =
        "w-full rounded-xl border border-pawcare-gray/80 bg-pawcare-white px-4 py-3.5 text-sm text-pawcare-black outline-none transition-all placeholder:text-pawcare-black/40 focus:border-pawcare-olive focus:ring-2 focus:ring-pawcare-olive/15";

    return (
        <section className="bg-pawcare-white py-20 md:py-28">

            <div className="mx-auto max-w-7xl px-6">
                <div className="grid overflow-hidden rounded-[2rem] bg-pawcare-cream lg:grid-cols-2">

                    {/* Left Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative min-h-[420px] overflow-hidden md:min-h-[550px]"
                    >
                        <img
                            src="/contactform.webp"
                            alt="A happy dog spending time with its caregiver"
                            className="absolute inset-0 h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-pawcare-black/80 via-pawcare-black/10 to-transparent" />

                        <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-pawcare-olive text-pawcare-white">
                                <PawPrint size={23} />
                            </div>

                            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-pawcare-cream">
                                We're All Ears
                            </p>

                            <h2 className="max-w-md text-3xl font-bold leading-tight text-pawcare-white md:text-4xl">
                                Every Little Concern Deserves a Little Care.
                            </h2>

                            <p className="mt-4 max-w-md text-sm leading-relaxed text-pawcare-white/75 md:text-base">
                                Tell us what's on your mind. We're here to
                                listen, help, and make things easier for
                                you and your furry companion.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="px-6 py-12 md:px-12 md:py-14 lg:px-14"
                    >
                        <div className="mb-9">
                            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-pawcare-olive">
                                Get In Touch
                            </p>

                            <h3 className="text-3xl font-bold leading-tight text-pawcare-brown md:text-4xl">
                                Send Us a Message
                            </h3>

                            <p className="mt-3 text-sm leading-relaxed text-pawcare-black/60">
                                Fill out the form below and our team will
                                get back to you.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Name */}
                            <div>
                                <label
                                    htmlFor="contact-name"
                                    className="mb-2 block text-sm font-semibold text-pawcare-brown"
                                >
                                    Your Name
                                </label>

                                <div className="relative">
                                    <UserRound
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-pawcare-black/40"
                                    />
                                    <input
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        required
                                        autoComplete="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        className={`${inputClass} pl-11`}
                                    />
                                </div>
                            </div>

                            {/* Email and Phone */}
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="contact-email"
                                        className="mb-2 block text-sm font-semibold text-pawcare-brown"
                                    >
                                        Email Address
                                    </label>

                                    <div className="relative">
                                        <Mail
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-pawcare-black/40"
                                        />
                                        <input
                                            id="contact-email"
                                            name="email"
                                            type="email"
                                            required
                                            autoComplete="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="you@example.com"
                                            className={`${inputClass} pl-11`}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-phone"
                                        className="mb-2 block text-sm font-semibold text-pawcare-brown"
                                    >
                                        Phone Number
                                    </label>

                                    <div className="relative">
                                        <Phone
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-pawcare-black/40"
                                        />
                                        <input
                                            id="contact-phone"
                                            name="phone"
                                            type="tel"
                                            autoComplete="tel"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="Your phone number"
                                            className={`${inputClass} pl-11`}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Subject */}
                            <div>
                                <label
                                    htmlFor="contact-subject"
                                    className="mb-2 block text-sm font-semibold text-pawcare-brown"
                                >
                                    Subject
                                </label>

                                <select
                                    id="contact-subject"
                                    name="subject"
                                    required
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className={inputClass}
                                >
                                    <option value="" disabled>
                                        Select a subject
                                    </option>
                                    <option value="General Inquiry">
                                        General Inquiry
                                    </option>
                                    <option value="Pet Grooming">
                                        Pet Grooming
                                    </option>
                                    <option value="Pet Care">
                                        Pet Care
                                    </option>
                                    <option value="Appointment">
                                        Appointment
                                    </option>
                                    <option value="Other">
                                        Other
                                    </option>
                                </select>
                            </div>

                            {/* Message */}
                            <div>
                                <label
                                    htmlFor="contact-message"
                                    className="mb-2 block text-sm font-semibold text-pawcare-brown"
                                >
                                    Your Message
                                </label>

                                <div className="relative">
                                    <MessageSquare
                                        size={18}
                                        className="absolute left-4 top-4 text-pawcare-black/40"
                                    />
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows={4}
                                        required
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us how we can help..."
                                        className={`${inputClass} resize-none pl-11`}
                                    />
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-pawcare-olive px-6 py-4 font-semibold text-pawcare-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-pawcare-brown hover:shadow-lg"
                            >
                                Send Message
                                <Send
                                    size={18}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </button>

                            <p className="flex items-center justify-center gap-2 text-center text-xs text-pawcare-black/50">
                                <CheckCircle2 size={15} className="text-pawcare-olive" />
                                Your information will be handled with care.
                            </p>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default ContactForm;
