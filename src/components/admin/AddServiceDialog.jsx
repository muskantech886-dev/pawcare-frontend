import { useEffect, useState } from "react";
import { X, Plus, Trash2, ImagePlus, Loader2 } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const initialForm = {
    title: "",
    shortDescription: "",
    description: "",
    highlights: [""],
    price: "",
    duration: "",
    image: "",
    isActive: true,
};

const MAX_FILE_SIZE = 4 * 1024 * 1024;

function AddServiceDialog({ onClose, onSuccess, service = null }) {
    const [formData, setFormData] = useState(() =>
        service
            ? {
                  title: service.title || "",
                  shortDescription: service.shortDescription || "",
                  description: service.description || "",
                  highlights: service.highlights?.length
                      ? service.highlights
                      : [""],
                  price: service.price ?? "",
                  duration: service.duration ?? "",
                  image: service.image || "",
                  isActive: service.isActive,
              }
            : initialForm
    );

    const [imageFile, setImageFile] = useState(null);
    const [preview, setPreview] = useState(service?.image || "");
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");

    const isEditing = Boolean(service);
    const busy = loading || uploading;

    // Generate local preview when a new image is selected.
    useEffect(() => {
        if (!imageFile) return;

        const url = URL.createObjectURL(imageFile);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [imageFile]);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function handleImageChange(e) {
        const file = e.target.files?.[0];

        setError("");

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            setError("Choose a JPG, PNG, or WebP image.");
            e.target.value = "";
            return;
        }

        if (file.size > MAX_FILE_SIZE) {
            setError("Image must be smaller than 4 MB.");
            e.target.value = "";
            return;
        }

        setImageFile(file);
    }

    function removeImage() {
        setImageFile(null);
        setPreview("");

        setFormData((prev) => ({
            ...prev,
            image: "",
        }));

        const input = document.getElementById("service-image");

        if (input) {
            input.value = "";
        }
    }

    function updateHighlight(index, value) {
        setFormData((prev) => ({
            ...prev,
            highlights: prev.highlights.map((item, i) =>
                i === index ? value : item
            ),
        }));
    }

    function addHighlight() {
        if (formData.highlights.length >= 20) return;

        setFormData((prev) => ({
            ...prev,
            highlights: [...prev.highlights, ""],
        }));
    }

    function removeHighlight(index) {
        if (formData.highlights.length === 1) return;

        setFormData((prev) => ({
            ...prev,
            highlights: prev.highlights.filter((_, i) => i !== index),
        }));
    }

    async function uploadImage() {
        if (!imageFile) return "";

        const body = new FormData();
        body.append("image", imageFile);

        setUploading(true);

        try {
            const response = await fetch(
                "/api/admin/services/upload",
                {
                    method: "POST",
                    credentials: "same-origin",
                    body,
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.statusMessage ||
                        result.message ||
                        "Image upload failed."
                );
            }

            return result.data.url;
        } finally {
            setUploading(false);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const imageUrl = await uploadImage();

            const payload = {
                ...formData,

                // Keep the existing image if no new image was uploaded.
                image: imageUrl || formData.image || null,

                highlights: formData.highlights
                    .map((item) => item.trim())
                    .filter(Boolean),

                price: formData.price
                    ? Number(formData.price)
                    : null,

                duration: formData.duration
                    ? Number(formData.duration)
                    : null,
            };

            const response = await fetch(
                isEditing
                    ? `/api/admin/services/${service.id}`
                    : "/api/admin/services",
                {
                    method: isEditing ? "PUT" : "POST",
                    credentials: "same-origin",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.statusMessage ||
                        result.message ||
                        `Failed to ${isEditing ? "update" : "create"} service.`
                );
            }

            onSuccess(result.data);
            onClose();
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="service-dialog-title"
                className="flex w-full max-w-2xl max-h-[92vh] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
                {/* Header */}
                <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
                    <div>
                        <h2
                            id="service-dialog-title"
                            className="text-xl font-bold text-pawcare-black"
                        >
                            {isEditing ? "Edit Service" : "Add New Service"}
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            {isEditing
                                ? "Update your service details."
                                : "Enter the details of your service."}
                        </p>
                    </div>

                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={onClose}
                        disabled={busy}
                        aria-label="Close dialog"
                    >
                        <X className="h-5 w-5" />
                    </Button>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="flex min-h-0 flex-1 flex-col"
                >
                    <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
                        {/* Title */}
                        <Field label="Service Title" htmlFor="title">
                            <Input
                                id="title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. Pet Grooming"
                                minLength={2}
                                maxLength={150}
                                required
                            />
                        </Field>

                        {/* Short description */}
                        <Field
                            label="Short Description"
                            htmlFor="shortDescription"
                        >
                            <Textarea
                                id="shortDescription"
                                name="shortDescription"
                                value={formData.shortDescription}
                                onChange={handleChange}
                                placeholder="A short introduction to this service..."
                                rows={2}
                                minLength={5}
                                maxLength={500}
                                required
                                className="min-h-20 resize-y"
                            />
                        </Field>

                        {/* Full description */}
                        <Field
                            label="Full Description"
                            htmlFor="description"
                        >
                            <Textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe the service in detail..."
                                rows={5}
                                minLength={10}
                                required
                                className="min-h-28 resize-y"
                            />
                        </Field>

                        {/* Highlights */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <Label>Highlights</Label>

                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={addHighlight}
                                    disabled={
                                        formData.highlights.length >= 20
                                    }
                                    className="text-pawcare-olive"
                                >
                                    <Plus className="mr-1 h-4 w-4" />
                                    Add highlight
                                </Button>
                            </div>

                            {formData.highlights.map(
                                (highlight, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-2"
                                    >
                                        <Input
                                            value={highlight}
                                            onChange={(e) =>
                                                updateHighlight(
                                                    index,
                                                    e.target.value
                                                )
                                            }
                                            placeholder={`Highlight ${
                                                index + 1
                                            }`}
                                            maxLength={200}
                                            required
                                        />

                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() =>
                                                removeHighlight(index)
                                            }
                                            disabled={
                                                formData.highlights.length ===
                                                1
                                            }
                                            className="shrink-0 text-red-500"
                                            aria-label="Remove highlight"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                )
                            )}
                        </div>

                        {/* Price and duration */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <Field label="Price" htmlFor="price">
                                <Input
                                    id="price"
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    min="0.01"
                                    step="0.01"
                                    placeholder="e.g. 50"
                                />
                            </Field>

                            <Field
                                label="Duration (minutes)"
                                htmlFor="duration"
                            >
                                <Input
                                    id="duration"
                                    type="number"
                                    name="duration"
                                    value={formData.duration}
                                    onChange={handleChange}
                                    min="1"
                                    step="1"
                                    placeholder="e.g. 30"
                                />
                            </Field>
                        </div>

                        {/* Image */}
                        <div className="space-y-3">
                            <Label htmlFor="service-image">
                                Service Image
                            </Label>

                            <label
                                htmlFor="service-image"
                                className="flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 p-4 text-center transition hover:border-pawcare-olive hover:bg-pawcare-cream/30"
                            >
                                <ImagePlus className="mb-2 h-7 w-7 text-pawcare-olive" />

                                <span className="text-sm font-semibold text-gray-700">
                                    Choose an image
                                </span>

                                <span className="mt-1 text-xs text-gray-500">
                                    JPG, PNG or WebP · Maximum 4 MB
                                </span>
                            </label>

                            <Input
                                id="service-image"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImageChange}
                                className="sr-only"
                            />

                            {preview && (
                                <div className="relative w-full overflow-hidden rounded-xl border border-gray-200">
                                    <img
                                        src={preview}
                                        alt="Service preview"
                                        className="h-44 w-full object-cover"
                                    />

                                    <Button
                                        type="button"
                                        variant="destructive"
                                        size="sm"
                                        onClick={removeImage}
                                        disabled={busy}
                                        className="absolute right-2 top-2"
                                    >
                                        <Trash2 className="mr-1 h-4 w-4" />
                                        Remove
                                    </Button>
                                </div>
                            )}

                            {imageFile && (
                                <p className="text-xs text-gray-500">
                                    {imageFile.name}
                                </p>
                            )}
                        </div>

                        {/* Active status */}
                        <div className="flex items-center gap-3 rounded-lg border border-gray-100 p-3">
                            <Checkbox
                                id="isActive"
                                checked={formData.isActive}
                                onCheckedChange={(checked) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        isActive: checked === true,
                                    }))
                                }
                            />

                            <Label
                                htmlFor="isActive"
                                className="cursor-pointer"
                            >
                                Active service
                            </Label>
                        </div>

                        {/* Error */}
                        {error && (
                            <p
                                role="alert"
                                className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
                            >
                                {error}
                            </p>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="flex shrink-0 justify-end gap-3 border-t border-gray-100 bg-white px-5 py-4 sm:px-6">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            disabled={busy}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            disabled={busy}
                            className="bg-pawcare-brown text-white hover:bg-pawcare-olive"
                        >
                            {busy && (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}

                            {uploading
                                ? "Uploading image..."
                                : loading
                                  ? "Saving..."
                                  : isEditing
                                    ? "Update Service"
                                    : "Save Service"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function Field({ label, htmlFor, children }) {
    return (
        <div className="min-w-0 space-y-2">
            <Label htmlFor={htmlFor}>{label}</Label>
            {children}
        </div>
    );
}

export default AddServiceDialog;