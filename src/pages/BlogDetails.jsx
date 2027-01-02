
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

function BlogDetails() {
    const { id } = useParams();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(`/api/blogs/${encodeURIComponent(id)}`);

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.statusMessage || "Blog not found.");
                }

                setBlog(result.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
        });

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center text-gray-500">
                Loading article...
            </div>
        );
    }

    if (error || !blog) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
                <BookOpen size={45} className="text-pawcare-olive" />
                <h2 className="mt-5 text-2xl font-bold text-pawcare-brown">
                    Article not found
                </h2>
                <p className="mt-2 text-gray-500">
                    {error || "This article may no longer be available."}
                </p>
                <Link
                    to="/blogs"
                    className="mt-6 rounded-xl bg-pawcare-brown px-6 py-3 text-white"
                >
                    Back to Blogs
                </Link>
            </div>
        );
    }

    return (
        <main className="bg-white">
            <section className="bg-pawcare-cream px-6 py-12 md:py-16">
                <div className="max-w-4xl mx-auto">
                    <Link
                        to="/blogs"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-pawcare-brown hover:text-pawcare-olive"
                    >
                        <ArrowLeft size={17} />
                        Back to Blogs
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-10"
                    >
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <CalendarDays size={16} />
                            {formatDate(blog.createdAt)}
                        </div>

                        <h1 className="mt-5 text-3xl md:text-5xl font-bold leading-tight text-pawcare-brown">
                            {blog.title}
                        </h1>

                        {blog.excerpt && (
                            <p className="mt-6 text-lg leading-relaxed text-gray-600">
                                {blog.excerpt}
                            </p>
                        )}
                    </motion.div>
                </div>
            </section>

            <article className="max-w-4xl mx-auto px-6 py-12 md:py-16">
                {blog.coverImage && (
                    <div className="overflow-hidden rounded-2xl mb-12">
                        <img
                            src={blog.coverImage}
                            alt={blog.title}
                            className="w-full max-h-[520px] object-cover"
                        />
                    </div>
                )}

                <div className="whitespace-pre-wrap break-words text-gray-700 text-base md:text-lg leading-8">
                    {blog.content}
                </div>

                <div className="mt-14 border-t border-gray-200 pt-8">
                    <Link
                        to="/blogs"
                        className="inline-flex items-center gap-2 font-semibold text-pawcare-brown hover:text-pawcare-olive"
                    >
                        <ArrowLeft size={17} />
                        Explore more articles
                    </Link>
                </div>
            </article>
        </main>
    );
}

export default BlogDetails;
