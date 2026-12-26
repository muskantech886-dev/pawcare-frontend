
function AboutIntro() {
    return (
        <section className="bg-white py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <div>
                        <p className="text-pawcare-olive font-semibold uppercase tracking-[0.2em] mb-4">
                            Who We Are
                        </p>

                        <h2 className="text-3xl md:text-5xl font-bold text-pawcare-brown leading-tight mb-6">
                            A Place Where
                            <span className="block text-pawcare-olive">
                                Pets Come First.
                            </span>
                        </h2>

                        <p className="text-pawcare-black/70 leading-relaxed mb-5">
                            At PAWCARE, we believe pets are more than just animals.
                            They are family members who deserve love, attention,
                            and proper healthcare.
                        </p>

                        <p className="text-pawcare-black/70 leading-relaxed mb-5">
                            Our goal is to create a comfortable and caring
                            environment where pets receive attention and
                            families feel supported.
                        </p>

                        <p className="text-pawcare-black/70 leading-relaxed">
                            We are passionate about promoting pet wellness
                            through compassionate care and responsible
                            healthcare practices.
                        </p>
                    </div>

                    {/* Right Content */}
                    <div className="bg-pawcare-cream rounded-3xl p-10 md:p-14">
                        <div className="text-center">
                            <div className="text-7xl mb-6">🐾</div>

                            <h3 className="text-2xl md:text-3xl font-bold text-pawcare-brown mb-4">
                                Every Pet Matters
                            </h3>

                            <p className="text-pawcare-black/70 leading-relaxed">
                                Every little paw deserves a lifetime of
                                happiness, health, and unconditional love.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default AboutIntro;
