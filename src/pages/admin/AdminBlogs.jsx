import { useEffect, useState } from "react";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    Eye,
    FileText,
} from "lucide-react";

import AddBlogDialog from "../../components/admin/blogs/AddBlogDialog";
import DeleteConfirmDialog from "../../components/admin/DeleteConfirmDialog";

function AdminBlogs() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [editingBlog, setEditingBlog] = useState(null);
    const [deletingBlog, setDeletingBlog] = useState(null);

    const fetchBlogs = async () => {
        try {
            const response = await fetch("/api/admin/blogs");
            const result = await response.json();

            if (!response.ok) throw new Error(result.statusMessage);

            setBlogs(result.data);
        } catch (error) {
            console.error("Failed to fetch blogs:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const filteredBlogs = blogs.filter((blog) =>
        blog.title.toLowerCase().includes(search.toLowerCase())
    );

    const handleDelete = async () => {
        const response = await fetch(
            `/api/admin/blogs/${deletingBlog.id}`,
            { method: "DELETE" }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.statusMessage || "Delete failed.");
        }

        setBlogs((prev) =>
            prev.filter((blog) => blog.id !== deletingBlog.id)
        );

        setDeletingBlog(null);
    };

    const getStatusStyle = (status) => {
        const styles = {
            PUBLISHED: "bg-green-100 text-green-700",
            DRAFT: "bg-yellow-100 text-yellow-700",
            ARCHIVED: "bg-gray-100 text-gray-600",
        };

        return styles[status] || styles.DRAFT;
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-pawcare-brown">
                        Blog Management
                    </h1>
                    <p className="text-sm text-gray-500">
                        Create and manage your blog posts.
                    </p>
                </div>

                <button
                    onClick={() => setEditingBlog({})}
                    className="flex items-center justify-center gap-2 rounded-lg bg-pawcare-brown px-4 py-2.5 text-sm font-semibold text-white"
                >
                    <Plus size={18} />
                    Add Blog
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                {["PUBLISHED", "DRAFT", "ARCHIVED"].map((status) => (
                    <div key={status} className="rounded-xl border bg-white p-4">
                        <p className="text-sm text-gray-500">{status}</p>
                        <p className="mt-1 text-2xl font-bold text-pawcare-brown">
                            {blogs.filter((blog) => blog.status === status).length}
                        </p>
                    </div>
                ))}
            </div>

            <div className="rounded-xl border bg-white">
                <div className="border-b p-4">
                    <div className="relative max-w-sm">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search blogs..."
                            className="w-full rounded-lg border py-2 pl-10 pr-3 text-sm outline-none focus:border-pawcare-olive"
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="p-10 text-center text-gray-500">
                        Loading blogs...
                    </div>
                ) : filteredBlogs.length === 0 ? (
                    <div className="p-10 text-center">
                        <FileText className="mx-auto mb-2 text-gray-400" />
                        <p className="text-sm text-gray-500">
                            No blogs found.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-gray-500">
                                <tr>
                                    <th className="p-4">Blog</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Created</th>
                                    <th className="p-4 text-right">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y">
                                {filteredBlogs.map((blog) => (
                                    <tr key={blog.id}>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                {blog.coverImage ? (
                                                    <img
                                                        src={blog.coverImage}
                                                        alt=""
                                                        className="h-12 w-16 rounded-lg object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-pawcare-cream">
                                                        <FileText size={20} />
                                                    </div>
                                                )}

                                                <div>
                                                    <p className="font-semibold text-pawcare-brown">
                                                        {blog.title}
                                                    </p>
                                                    <p className="text-xs text-gray-400">
                                                        {blog.slug}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="p-4">
                                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(blog.status)}`}>
                                                {blog.status}
                                            </span>
                                        </td>

                                        <td className="p-4 text-gray-500">
                                            {new Date(blog.createdAt).toLocaleDateString()}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => setEditingBlog(blog)}
                                                    className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                                                    title="Edit"
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    onClick={() => setDeletingBlog(blog)}
                                                    className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {editingBlog !== null && (
                <AddBlogDialog
                    blog={editingBlog.id ? editingBlog : null}
                    onClose={() => setEditingBlog(null)}
                    onSuccess={fetchBlogs}
                />
            )}

            {deletingBlog && (
                <DeleteConfirmDialog
                    title="Delete blog?"
                    description="This blog will be permanently deleted."
                    itemName={deletingBlog.title}
                    onConfirm={handleDelete}
                    onClose={() => setDeletingBlog(null)}
                />
            )}
        </div>
    );
}

export default AdminBlogs;