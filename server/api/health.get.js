
import { defineHandler } from "nitro";

export default defineHandler(() => {
    return {
        success: true,
        message: "PAWCARE backend is running",
    };
});
