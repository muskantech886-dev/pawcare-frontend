
import { Link } from "react-router-dom";

function ServicesCTA() {
    return (
        <section className="bg-pawcare-brown py-20 md:py-24">
            <div className="max-w-5xl mx-auto px-6 text-center">

                <p className="text-pawcare-olive font-semibold uppercase tracking-[0.2em] mb-5">
                    Your Pet Deserves the Best
                </p>

                <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
                    Ready to Give Your Pet
                    <span className="block text-pawcare-cream">
                        the Care They Deserve?
                    </span>
                </h2>

                <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-9">
                    Take the first step towards your pet's healthier and happier
                    life. Get in touch with the PAWCARE team today.
                </p>

                <Link
                    to="/contact"
                    className="inline-block bg-pawcare-olive hover:bg-pawcare-cream hover:text-pawcare-brown text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300"
                >
                    Contact Us
                </Link>

            </div>
        </section>
    );
}

export default ServicesCTA;
