
import { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";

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

function AddServiceDialog({ onClose, onSuccess }) {
    const [formData, setFormData] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function handleHighlightChange(index, value) {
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

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const payload = {
                ...formData,
                highlights: formData.highlights
                    .map((item) => item.trim())
                    .filter(Boolean),
                price: formData.price ? Number(formData.price) : null,
                duration: formData.duration
                    ? Number(formData.duration)
                    : null,
            };

            const response = await fetch("/api/admin/services", {
                method: "POST",
                credentials: "same-origin",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.statusMessage ||
                    result.message ||
                    "Failed to create service."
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl">
                <div className="flex items-center justify-between p-5 border-b border-gray-100">
                    <div>
                        <h2 className="text-xl font-bold text-pawcare-black">
                            Add New Service
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Enter the details of your service.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-gray-100"
                        aria-label="Close dialog"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-5 space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <Field label="Service Title">
                            <input
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                minLength={2}
                                maxLength={150}
                                className="form-input"
                                placeholder="e.g. Pet Grooming"
                            />
                        </Field>
                    </div>

                    <Field label="Short Description">
                        <textarea
                            name="shortDescription"
                            value={formData.shortDescription}
                            onChange={handleChange}
                            required
                            minLength={5}
                            maxLength={500}
                            rows={2}
                            className="form-input"
                        />
                    </Field>

                    <Field label="Full Description">
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            minLength={10}
                            rows={4}
                            className="form-input"
                        />
                    </Field>

                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="text-sm font-semibold text-gray-700">
                                Highlights
                            </label>

                            <button
                                type="button"
                                onClick={addHighlight}
                                disabled={formData.highlights.length >= 20}
                                className="text-sm font-semibold text-pawcare-olive"
                            >
                                + Add highlight
                            </button>
                        </div>

                        <div className="space-y-2">
                            {formData.highlights.map((highlight, index) => (
                                <div key={index} className="flex gap-2">
                                    <input
                                        value={highlight}
                                        onChange={(e) =>
                                            handleHighlightChange(
                                                index,
                                                e.target.value
                                            )
                                        }
                                        maxLength={200}
                                        required
                                        className="form-input"
                                        placeholder={`Highlight ${index + 1}`}
                                    />

                                    <button
                                        type="button"
                                        onClick={() => removeHighlight(index)}
                                        disabled={formData.highlights.length === 1}
                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-40"
                                        aria-label="Remove highlight"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        <Field label="Price">
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                min="0.01"
                                step="0.01"
                                className="form-input"
                                placeholder="e.g. 50"
                            />
                        </Field>

                        <Field label="Duration (minutes)">
                            <input
                                type="number"
                                name="duration"
                                value={formData.duration}
                                onChange={handleChange}
                                min="1"
                                step="1"
                                className="form-input"
                                placeholder="e.g. 30"
                            />
                        </Field>
                    </div>

                    <Field label="Image Path">
                        <input
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            maxLength={500}
                            className="form-input"
                            placeholder="/service1.png"
                        />
                    </Field>

                    <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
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
                        Active service
                    </label>

                    {error && (
                        <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                            {error}
                        </p>
                    )}

                    <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="px-5 py-2.5 rounded-xl bg-pawcare-brown text-white text-sm font-semibold hover:bg-pawcare-olive disabled:opacity-60"
                        >
                            {loading ? "Saving..." : "Save Service"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function Field({ label, children }) {
    return (
        <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
                {label}
            </label>
            {children}
        </div>
    );
}

export default AddServiceDialog;
