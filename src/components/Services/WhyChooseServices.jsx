
const reasons = [
    {
        icon: "❤️",
        title: "Compassionate Approach",
        description:
            "We believe every pet deserves kindness, patience, and personal attention."
    },
    {
        icon: "🩺",
        title: "Quality Care",
        description:
            "We focus on responsible care and supporting your pet's health and wellbeing."
    },
    {
        icon: "🐾",
        title: "Pet-First Service",
        description:
            "We consider every pet's individual needs and aim to make each visit comfortable."
    },
    {
        icon: "🤝",
        title: "Support for Pet Parents",
        description:
            "We value clear communication and helping pet parents make informed care decisions."
    }
];

function WhyChooseServices() {
    return (
        <section className="bg-white py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center max-w-2xl mx-auto mb-14">
                    <p className="text-pawcare-olive font-semibold uppercase tracking-[0.2em] mb-4">
                        Why PAWCARE
                    </p>

                    <h2 className="text-3xl md:text-5xl font-bold text-pawcare-brown mb-5">
                        Care That Comes From the Heart
                    </h2>

                    <p className="text-pawcare-black/70 text-base md:text-lg">
                        We want every pet and pet parent to feel welcomed,
                        supported, and cared for.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {reasons.map((reason) => (
                        <div
                            key={reason.title}
                            className="bg-pawcare-cream rounded-2xl p-8 text-center hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="text-5xl mb-6">
                                {reason.icon}
                            </div>

                            <h3 className="text-xl font-bold text-pawcare-brown mb-4">
                                {reason.title}
                            </h3>

                            <p className="text-pawcare-black/70 leading-relaxed">
                                {reason.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default WhyChooseServices;
