
import ServicesHero from "../components/Services/ServicesHero";
import ServicesIntro from "../components/Services/ServicesIntro";
import ServiceCards from "../components/Services/ServiceCards";
import WhyChooseServices from "../components/Services/WhyChooseServices";
import ServicesCTA from "../components/Services/ServicesCTA";

function Services() {
    return (
        <main>
            <ServicesHero />
            <ServicesIntro />
            <ServiceCards />
            <WhyChooseServices />
            <ServicesCTA />
        </main>
    );
}

export default Services;
