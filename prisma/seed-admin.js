
import { config } from "dotenv";
import bcrypt from "bcryptjs";

config({ path: ".env.local" });

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;

if (!email || !password || password.length < 6) {
    throw new Error(
        "Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters."
    );
}

const { default: prisma } = await import("../server/utils/prisma.js");

try {
    const existingAdmin = await prisma.admin.findUnique({
        where: { email },
    });

    if (existingAdmin) {
        console.log("Admin account already exists. No changes made.");
    } else {
        const passwordHash = await bcrypt.hash(password, 12);

        await prisma.admin.create({
            data: {
                email,
                passwordHash,
            },
        });

        console.log("Initial admin account created successfully.");
    }
} finally {
    await prisma.$disconnect();
}
