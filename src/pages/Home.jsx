
import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import AboutSection from "../components/home/AboutSection";

import WhyChooseUs from "../components/home/WhyChooseUs";
import Veterinarians from "../components/home/Veterinarians";
import Testimonials from "../components/home/Testimonials";
import FAQ from "../components/home/FAQ";
export default function Home() {
    return (
        <main>
            <Hero />
            <Services />
            <AboutSection />

            <WhyChooseUs />
            <Veterinarians />
            <Testimonials />
            <FAQ />


        </main>
    );
}
