import { put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import {
    createError,
    readMultipartFormData,
} from "h3";

import { requireAdmin } from "../../../utils/requireAdmin.js";

const MAX_FILE_SIZE = 4 * 1024 * 1024;

const IMAGE_TYPES = {
    jpeg: { mime: "image/jpeg", extension: "jpg" },
    png: { mime: "image/png", extension: "png" },
    webp: { mime: "image/webp", extension: "webp" },
};

function detectImageType(data) {
    const bytes = Buffer.from(data);

    // JPEG
    if (
        bytes[0] === 0xff &&
        bytes[1] === 0xd8 &&
        bytes[2] === 0xff
    ) {
        return IMAGE_TYPES.jpeg;
    }

    // PNG
    if (
        bytes.subarray(0, 8).equals(
            Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
        )
    ) {
        return IMAGE_TYPES.png;
    }

    // WEBP
    if (
        bytes.toString("ascii", 0, 4) === "RIFF" &&
        bytes.toString("ascii", 8, 12) === "WEBP"
    ) {
        return IMAGE_TYPES.webp;
    }

    return null;
}

export default async function uploadServiceImage(event) {
    await requireAdmin(event);

    const parts = await readMultipartFormData(event);

    const file = parts?.find(
        (part) => part.name === "image" && part.filename
    );

    if (!file?.data?.length) {
        throw createError({
            statusCode: 400,
            statusMessage: "Please select an image.",
        });
    }

    if (file.data.length > MAX_FILE_SIZE) {
        throw createError({
            statusCode: 413,
            statusMessage: "Image must be smaller than 4 MB.",
        });
    }

    const imageType = detectImageType(file.data);

    if (!imageType) {
        throw createError({
            statusCode: 400,
            statusMessage: "Only valid JPG, PNG, and WebP images are allowed.",
        });
    }

    try {
        const blob = await put(
            `services/${randomUUID()}.${imageType.extension}`,
            Buffer.from(file.data),
            {
                access: "public",
                contentType: imageType.mime,
            }
        );

        return {
            success: true,
            data: {
                url: blob.url,
                pathname: blob.pathname,
            },
        };
    } catch (error) {
        console.error("Service image upload failed:", error);

        throw createError({
            statusCode: 500,
            statusMessage: "Image upload failed. Please try again.",
        });
    }
}