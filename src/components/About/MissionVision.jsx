
const values = [
    {
        icon: "🎯",
        title: "Our Mission",
        description:
            "To provide compassionate and quality pet care while helping every pet live a healthier, happier life."
    },
    {
        icon: "🌟",
        title: "Our Vision",
        description:
            "To build a trusted pet wellness centre where every pet receives love, respect, and the best possible care."
    }
];

function MissionVision() {
    return (
        <section className="bg-pawcare-cream py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center max-w-2xl mx-auto mb-14">
                    <p className="text-pawcare-olive font-semibold uppercase tracking-[0.2em] mb-4">
                        What Drives Us
                    </p>

                    <h2 className="text-3xl md:text-5xl font-bold text-pawcare-brown">
                        Our Mission & Vision
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {values.map((item) => (
                        <div
                            key={item.title}
                            className="bg-white rounded-2xl p-8 md:p-12 text-center hover:-translate-y-2 transition-transform duration-300 shadow-sm"
                        >
                            <div className="text-5xl mb-6">
                                {item.icon}
                            </div>

                            <h3 className="text-2xl font-bold text-pawcare-brown mb-5">
                                {item.title}
                            </h3>

                            <p className="text-pawcare-black/70 leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default MissionVision;
