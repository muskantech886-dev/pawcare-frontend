
import { defineHandler } from "nitro";
import prisma from "../../utils/prisma.js";
import { requireAdmin } from "../../utils/requireAdmin.js";

export default defineHandler(async (event) => {
    await requireAdmin(event);

    const settings = await prisma.siteSettings.findUnique({
        where: { id: "default" },
    });

    return {
        success: true,
        data: settings,
    };
});
