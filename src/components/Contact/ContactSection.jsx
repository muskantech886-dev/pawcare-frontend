
function ContactSection() {
    return (
        <section className="bg-pawcare-cream py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center max-w-2xl mx-auto mb-14">
                    <p className="text-pawcare-olive font-semibold uppercase tracking-[0.2em] mb-4">
                        Get In Touch
                    </p>

                    <h2 className="text-3xl md:text-5xl font-bold text-pawcare-brown mb-5">
                        We'd Love to Hear From You
                    </h2>

                    <p className="text-pawcare-black/70">
                        Have questions about your pet's health? Contact our team.
                        We're happy to help.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                    {/* Contact Information */}
                    <div className="bg-pawcare-brown text-white p-8 md:p-10 rounded-2xl">
                        <h3 className="text-2xl font-bold mb-8">
                            Contact Information
                        </h3>

                        <div className="space-y-7">
                            <div>
                                <h4 className="text-pawcare-cream font-semibold mb-2">
                                    📍 Address
                                </h4>
                                <p className="text-white/80">
                                    Your clinic address will appear here.
                                </p>
                            </div>

                            <div>
                                <h4 className="text-pawcare-cream font-semibold mb-2">
                                    📞 Phone
                                </h4>
                                <p className="text-white/80">
                                    +91 XXXXX XXXXX
                                </p>
                            </div>

                            <div>
                                <h4 className="text-pawcare-cream font-semibold mb-2">
                                    ✉️ Email
                                </h4>
                                <p className="text-white/80">
                                    info@pawcare.com
                                </p>
                            </div>

                            <div>
                                <h4 className="text-pawcare-cream font-semibold mb-2">
                                    🕒 Working Hours
                                </h4>
                                <p className="text-white/80">
                                    Monday – Saturday
                                    <br />
                                    9:00 AM – 6:00 PM
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm">
                        <h3 className="text-2xl font-bold text-pawcare-brown mb-8">
                            Send Us a Message
                        </h3>

                        <form className="space-y-5">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full border border-pawcare-gray rounded-lg px-4 py-3 outline-none focus:border-pawcare-olive"
                            />

                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full border border-pawcare-gray rounded-lg px-4 py-3 outline-none focus:border-pawcare-olive"
                            />

                            <input
                                type="text"
                                placeholder="Subject"
                                className="w-full border border-pawcare-gray rounded-lg px-4 py-3 outline-none focus:border-pawcare-olive"
                            />

                            <textarea
                                rows="5"
                                placeholder="Your Message"
                                className="w-full border border-pawcare-gray rounded-lg px-4 py-3 outline-none focus:border-pawcare-olive resize-none"
                            />

                            <button
                                type="submit"
                                className="w-full bg-pawcare-olive hover:bg-pawcare-brown text-white font-semibold py-3 rounded-lg transition-colors duration-300"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default ContactSection;
