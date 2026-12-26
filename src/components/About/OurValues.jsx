
const values = [
    {
        icon: "❤️",
        title: "Compassion",
        description:
            "We treat every pet with kindness, patience, and genuine love."
    },
    {
        icon: "🩺",
        title: "Quality Care",
        description:
            "We believe every pet deserves attentive and responsible healthcare."
    },
    {
        icon: "🤝",
        title: "Trust",
        description:
            "We value honest communication and strong relationships with pet parents."
    },
    {
        icon: "🐾",
        title: "Commitment",
        description:
            "We are dedicated to supporting pets throughout every stage of life."
    }
];

function OurValues() {
    return (
        <section className="bg-white py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center max-w-2xl mx-auto mb-14">
                    <p className="text-pawcare-olive font-semibold uppercase tracking-[0.2em] mb-4">
                        What We Believe
                    </p>

                    <h2 className="text-3xl md:text-5xl font-bold text-pawcare-brown mb-5">
                        Our Core Values
                    </h2>

                    <p className="text-pawcare-black/70 text-base md:text-lg">
                        The values that guide everything we do at PAWCARE.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((value) => (
                        <div
                            key={value.title}
                            className="bg-pawcare-cream rounded-2xl p-8 text-center hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="text-5xl mb-6">
                                {value.icon}
                            </div>

                            <h3 className="text-xl font-bold text-pawcare-brown mb-4">
                                {value.title}
                            </h3>

                            <p className="text-pawcare-black/70 leading-relaxed">
                                {value.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default OurValues;
