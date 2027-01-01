import { useEffect, useState } from "react";
import { Loader2, Upload, X } from "lucide-react";

function AddBlogDialog({ onClose, onSuccess, blog = null }) {
    const isEditing = Boolean(blog);

    const [formData, setFormData] = useState({
        title: blog?.title || "",
        excerpt: blog?.excerpt || "",
        content: blog?.content || "",
        coverImage: blog?.coverImage || "",
        status: blog?.status || "DRAFT",
    });

    const [imageFile, setImageFile] = useState(null);
    const [preview, setPreview] = useState(blog?.coverImage || "");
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

        if (file.size > 4 * 1024 * 1024) {
            setError("Image must be smaller than 4 MB.");
            return;
        }

        setError("");
        setImageFile(file);
    };

    const removeImage = () => {
        setImageFile(null);
        setPreview("");
        setFormData((prev) => ({
            ...prev,
            coverImage: "",
        }));
    };

    const uploadImage = async () => {
        if (!imageFile) return formData.coverImage || null;

        const uploadData = new FormData();
        uploadData.append("file", imageFile);

        const response = await fetch("/api/admin/blogs/upload", {
            method: "POST",
            body: uploadData,
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.statusMessage || "Image upload failed."
            );
        }

        return result.data.url;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.title.trim() || !formData.content.trim()) {
            setError("Title and content are required.");
            return;
        }

        try {
            setLoading(true);

            const coverImage = await uploadImage();

            const payload = {
                ...formData,
                title: formData.title.trim(),
                excerpt: formData.excerpt.trim() || null,
                content: formData.content.trim(),
                coverImage,
            };

            const response = await fetch(
                isEditing
                    ? `/api/admin/blogs/${blog.id}`
                    : "/api/admin/blogs",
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
                    result.statusMessage || "Failed to save blog."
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
            <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-pawcare-brown">
                            {isEditing ? "Edit Blog" : "Add Blog"}
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Create and manage your blog post.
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
                            Blog Title *
                        </label>
                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            maxLength={200}
                            placeholder="Enter blog title"
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-pawcare-olive"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Excerpt
                        </label>
                        <textarea
                            name="excerpt"
                            value={formData.excerpt}
                            onChange={handleChange}
                            rows={3}
                            maxLength={2000}
                            placeholder="Write a short blog summary..."
                            className="w-full resize-y rounded-lg border px-4 py-3 outline-none focus:border-pawcare-olive"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Blog Content *
                        </label>
                        <textarea
                            name="content"
                            value={formData.content}
                            onChange={handleChange}
                            rows={12}
                            required
                            placeholder="Write your blog content here..."
                            className="w-full resize-y rounded-lg border px-4 py-3 outline-none focus:border-pawcare-olive"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Cover Image
                        </label>

                        <div className="flex items-center gap-4">
                            {preview ? (
                                <div className="relative">
                                    <img
                                        src={preview}
                                        alt="Blog cover preview"
                                        className="h-24 w-32 rounded-xl object-cover"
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
                                <div className="flex h-24 w-32 items-center justify-center rounded-xl bg-pawcare-cream text-pawcare-brown">
                                    <Upload size={24} />
                                </div>
                            )}

                            <label className="cursor-pointer rounded-lg border border-pawcare-brown px-4 py-2 text-sm font-medium text-pawcare-brown hover:bg-pawcare-cream">
                                Choose Image
                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </label>
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Publish Status
                        </label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-pawcare-olive"
                        >
                            <option value="DRAFT">Draft</option>
                            <option value="PUBLISHED">Published</option>
                            <option value="ARCHIVED">Archived</option>
                        </select>
                    </div>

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
                            {loading && (
                                <Loader2 size={16} className="animate-spin" />
                            )}
                            {isEditing ? "Save Changes" : "Create Blog"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddBlogDialog;