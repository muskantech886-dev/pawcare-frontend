
import { defineHandler } from "nitro";
import { deleteCookie } from "h3";

export default defineHandler((event) => {
    deleteCookie(event, "pawcare_admin_session", {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
    });

    return {
        success: true,
        message: "Logged out successfully",
    };
});
