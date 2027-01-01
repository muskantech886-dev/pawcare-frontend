
import { useEffect, useState } from "react";
import { Loader2, Upload, X } from "lucide-react";

function AddVetDialog({ onClose, onSuccess, vet = null }) {
    const isEditing = Boolean(vet);

    const [formData, setFormData] = useState({
        name: vet?.name || "",
        designation: vet?.designation || "",
        biography: vet?.biography || "",
        image: vet?.image || "",
        isActive: vet?.isActive ?? true,
    });

    const [imageFile, setImageFile] = useState(null);
    const [preview, setPreview] = useState(vet?.image || "");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!imageFile) return;

        const url = URL.createObjectURL(imageFile);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [imageFile]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5 MB.");
            return;
        }

        setError("");
        setImageFile(file);
    };

    const removeImage = () => {
        setImageFile(null);
        setPreview("");
        setFormData((prev) => ({ ...prev, image: "" }));
    };

    const uploadImage = async () => {
        if (!imageFile) return formData.image || null;

        const uploadData = new FormData();
        uploadData.append("file", imageFile);

        const response = await fetch("/api/admin/vets/upload", {
            method: "POST",
            body: uploadData,
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.statusMessage || "Image upload failed.");
        }

        return result.data.url;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.name.trim()) {
            setError("Veterinarian name is required.");
            return;
        }

        try {
            setLoading(true);

            const image = await uploadImage();

            const payload = {
                ...formData,
                name: formData.name.trim(),
                designation: formData.designation.trim() || null,
                biography: formData.biography.trim() || null,
                image,
            };

            const response = await fetch(
                isEditing
                    ? `/api/admin/vets/${vet.id}`
                    : "/api/admin/vets",
                {
                    method: isEditing ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.statusMessage || "Failed to save veterinarian."
                );
            }

            onSuccess(result.data);
            onClose();
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-pawcare-brown">
                            {isEditing ? "Edit Veterinarian" : "Add Veterinarian"}
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Enter veterinarian profile information.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 hover:bg-gray-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Profile Image
                        </label>

                        <div className="flex items-center gap-4">
                            {preview ? (
                                <div className="relative">
                                    <img
                                        src={preview}
                                        alt="Vet preview"
                                        className="h-24 w-24 rounded-xl object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={removeImage}
                                        className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ) : (
                                <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-pawcare-cream text-pawcare-brown">
                                    <Upload size={24} />
                                </div>
                            )}

                            <label className="cursor-pointer rounded-lg border border-pawcare-brown px-4 py-2 text-sm font-medium text-pawcare-brown hover:bg-pawcare-cream">
                                Choose Image
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </label>
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Full Name *
                        </label>
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Dr. John Smith"
                            maxLength={150}
                            required
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-pawcare-olive"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Designation
                        </label>
                        <input
                            name="designation"
                            value={formData.designation}
                            onChange={handleChange}
                            placeholder="Senior Veterinarian"
                            maxLength={150}
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-pawcare-olive"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Biography
                        </label>
                        <textarea
                            name="biography"
                            value={formData.biography}
                            onChange={handleChange}
                            rows={5}
                            maxLength={5000}
                            placeholder="Write veterinarian biography..."
                            className="w-full resize-y rounded-lg border px-4 py-3 outline-none focus:border-pawcare-olive"
                        />
                    </div>

                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={formData.isActive}
                            onChange={(e) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    isActive: e.target.checked,
                                }))
                            }
                            className="accent-pawcare-olive"
                        />
                        Active veterinarian
                    </label>

                    {error && (
                        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <div className="flex justify-end gap-3 border-t pt-5">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="rounded-lg border px-5 py-2.5 text-sm"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center gap-2 rounded-lg bg-pawcare-brown px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                        >
                            {loading && <Loader2 size={16} className="animate-spin" />}
                            {isEditing ? "Save Changes" : "Add Veterinarian"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddVetDialog;
