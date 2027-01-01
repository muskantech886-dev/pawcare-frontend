
import { defineHandler } from "nitro";
import { requireAdmin } from "../../utils/requireAdmin.js";

export default defineHandler(async (event) => {
    const admin = await requireAdmin(event);

    return {
        success: true,
        data: {
            id: admin.id,
            role: admin.role,
        },
    };
});
