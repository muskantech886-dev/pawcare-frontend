import { config } from "dotenv";

config({ path: ".env.local" });

const { default: prisma } = await import("../server/utils/prisma.js");
const vets = [
    {
        name: "Dr. Vinod Sharma",
        slug: "dr-vinod-sharma",
        designation: "Director & Head Veterinarian",
        image: "/vets/doctor-1.jpg",
    },
    {
        name: "Dr. Prabhakaran Palanichamy",
        slug: "dr-prabhakaran-palanichamy",
        designation: "Senior Veterinarian",
        image: "/vets/doctor-2.jpg",
    },
    {
        name: "Dr. Jharna Koul",
        slug: "dr-jharna-koul",
        designation: "Senior Veterinarian",
        image: "/vets/doctor-3.jpg",
    },
    {
        name: "Dr. Shivam Awasthi",
        slug: "dr-shivam-awasthi",
        designation: "Veterinary Associate",
        image: "/vets/doctor-4.jpg",
    },
];

async function main() {
    for (const vet of vets) {
        await prisma.vet.upsert({
            where: { slug: vet.slug },
            update: vet,
            create: vet,
        });
    }

    console.log(`Successfully seeded ${vets.length} veterinarians.`);
}

main()
    .catch((error) => {
        console.error("Veterinarian seeding failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });