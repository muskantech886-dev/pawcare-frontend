
const services = [
    {
        icon: "🩺",
        title: "Veterinary Consultation",
        description:
            "Professional veterinary consultations to understand your pet's health needs and provide appropriate guidance."
    },
    {
        icon: "💉",
        title: "Vaccination",
        description:
            "Support your pet's preventive healthcare with vaccination guidance and scheduled visits."
    },
    {
        icon: "🩻",
        title: "Health Checkups",
        description:
            "Regular health checkups to monitor your pet's overall health and wellbeing."
    },
    {
        icon: "✂️",
        title: "Pet Grooming",
        description:
            "Keep your furry friend clean, comfortable, and well-groomed with proper grooming care."
    },
    {
        icon: "🥗",
        title: "Nutrition Guidance",
        description:
            "Get guidance about balanced nutrition and healthy eating habits for your pet."
    },
    {
        icon: "🐾",
        title: "Pet Wellness Care",
        description:
            "General wellness support to help your pet maintain a healthy and happy lifestyle."
    }
];

function ServiceCards() {
    return (
        <section className="bg-pawcare-cream py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center max-w-2xl mx-auto mb-14">
                    <p className="text-pawcare-olive font-semibold uppercase tracking-[0.2em] mb-4">
                        Our Services
                    </p>

                    <h2 className="text-3xl md:text-5xl font-bold text-pawcare-brown mb-5">
                        Care for Every Paw
                    </h2>

                    <p className="text-pawcare-black/70 text-base md:text-lg">
                        Discover the services designed to support your pet's
                        health, comfort, and happiness.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <div
                            key={service.title}
                            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="text-5xl mb-6">
                                {service.icon}
                            </div>

                            <h3 className="text-xl font-bold text-pawcare-brown mb-4">
                                {service.title}
                            </h3>

                            <p className="text-pawcare-black/70 leading-relaxed">
                                {service.description}
                            </p>

                            <button className="mt-6 text-pawcare-olive font-semibold hover:text-pawcare-brown transition-colors">
                                Learn More →
                            </button>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default ServiceCards;
