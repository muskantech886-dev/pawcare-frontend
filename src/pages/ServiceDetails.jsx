
import { Link, useParams } from "react-router-dom";

import useServices from "../hooks/useServices";

import ServiceHero from "../components/Services/ServiceDetails/ServiceHero";
import ServiceOverview from "../components/Services/ServiceDetails/ServiceOverview";
import ServiceFeatures from "../components/Services/ServiceDetails/ServiceFeatures";
import ServiceFAQ from "../components/Services/ServiceDetails/ServiceFAQ";

function ServiceDetails() {
    const { slug } = useParams();
    const { services, loading, error } = useServices();

    const service = services.find((item) => item.slug === slug);

    if (loading) {
        return (
            <section className="flex min-h-[60vh] items-center justify-center bg-pawcare-cream">
                <p className="text-pawcare-brown">Loading service...</p>
            </section>
        );
    }

    if (error || !service) {
        return (
            <section className="flex min-h-[60vh] flex-col items-center justify-center bg-pawcare-cream px-6 text-center">
                <h1 className="text-4xl font-bold text-pawcare-brown">
                    Service Not Found
                </h1>

                <p className="mt-4 text-pawcare-black/65">
                    Sorry, the service you're looking for doesn't exist.
                </p>

                <Link
                    to="/services"
                    className="mt-8 rounded-full bg-pawcare-brown px-7 py-3 font-semibold text-pawcare-white transition hover:bg-pawcare-olive"
                >
                    Explore All Services
                </Link>
            </section>
        );
    }

    return (
        <main>
            <ServiceHero service={service} />
            <ServiceOverview service={service} />
            <ServiceFeatures service={service} />
            <ServiceFAQ service={service} />
        </main>
    );
}

export default ServiceDetails;
