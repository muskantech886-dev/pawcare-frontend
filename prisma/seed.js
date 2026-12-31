import prisma from "../server/utils/prisma.js";

const services = [
    {
        title: "Veterinary Consultation",
        slug: "veterinary-consultation",
        category: "Expert Guidance",
        image: "/service1.png",
        shortDescription:
            "Professional veterinary guidance to help you understand your pet's health, behaviour, and everyday care needs.",
        description:
            "Every pet has unique health needs. Veterinary consultation helps pet parents understand their companion's health concerns and make informed decisions about their care. Our approach focuses on understanding your pet, discussing your concerns, and guiding you towards appropriate next steps.",
        highlights: [
            "Discussion of health concerns",
            "Personalized care guidance",
            "Behaviour and lifestyle discussions",
            "Professional recommendations",
        ],
    },
    {
        title: "Vaccination",
        slug: "vaccination",
        category: "Preventive Care",
        image: "/service2.png",
        shortDescription:
            "Support your pet's preventive healthcare with appropriate vaccination guidance.",
        description:
            "Vaccination is an important part of preventive pet healthcare. A suitable vaccination plan depends on factors such as your pet's age, health, lifestyle, and vaccination history. Veterinary guidance helps pet parents understand the vaccinations and schedules appropriate for their companions.",
        highlights: [
            "Vaccination guidance",
            "Vaccination history review",
            "Schedule planning",
            "Preventive health support",
        ],
    },
    {
        title: "Health Checkups",
        slug: "health-checkups",
        category: "Health Monitoring",
        image: "/service3.png",
        shortDescription:
            "Routine health assessments to help you stay informed about your pet's overall wellbeing.",
        description:
            "Regular health checkups help assess your pet's overall condition and identify changes that may need attention. These visits provide an opportunity to discuss your pet's health, lifestyle, and any concerns you have noticed.",
        highlights: [
            "General health assessment",
            "Weight and body condition monitoring",
            "Discussion of health changes",
            "Personalized care recommendations",
        ],
    },
    {
        title: "Pet Grooming",
        slug: "pet-grooming",
        category: "Hygiene & Comfort",
        image: "/service4.png",
        shortDescription:
            "Thoughtful grooming to support your pet's cleanliness, coat condition, and everyday comfort.",
        description:
            "Grooming is about more than appearance. Regular grooming supports hygiene and helps keep your pet comfortable. The grooming approach can be adapted to your pet's coat type, individual needs, and comfort level.",
        highlights: [
            "Coat and fur care",
            "Hygiene maintenance",
            "Comfort-focused grooming",
            "Individual grooming attention",
        ],
    },
    {
        title: "Nutrition Guidance",
        slug: "nutrition-guidance",
        category: "Healthy Nutrition",
        image: "/service1.png",
        shortDescription:
            "Understand your pet's dietary needs and make more informed feeding decisions.",
        description:
            "Good nutrition plays an important role in your pet's overall wellbeing. Nutritional guidance helps pet parents understand feeding requirements based on factors such as age, lifestyle, and individual health needs.",
        highlights: [
            "Dietary guidance",
            "Feeding routine advice",
            "Age-appropriate nutrition discussions",
            "Healthy weight support",
        ],
    },
    {
        title: "Pet Wellness Care",
        slug: "pet-wellness-care",
        category: "Everyday Wellbeing",
        image: "/service2.png",
        shortDescription:
            "Support your companion's everyday wellbeing with thoughtful and consistent care.",
        description:
            "Pet wellness involves looking beyond individual health concerns and paying attention to your companion's overall lifestyle. A thoughtful wellness approach considers everyday habits, preventive care, activity, and individual needs.",
        highlights: [
            "Everyday wellness guidance",
            "Lifestyle recommendations",
            "Preventive care discussions",
            "Ongoing wellbeing support",
        ],
    },
];

async function main() {
    for (const service of services) {
        await prisma.service.upsert({
            where: { slug: service.slug },
            update: service,
            create: service,
        });
    }

    console.log(`Successfully seeded ${services.length} services.`);
}

main()
    .catch((error) => {
        console.error("Service seeding failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });