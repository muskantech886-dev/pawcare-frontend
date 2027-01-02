
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { ArrowRight, Calendar, PawPrint } from "lucide-react";

export default function BlogSection() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchBlogs = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch("/api/blogs");

            if (!response.ok) {
                throw new Error("Failed to fetch blog posts.");
            }

            const result = await response.json();
            setBlogs(result.data || []);
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
        });

    return (
        <section
            className="relative overflow-hidden px-6 py-16 md:py-24"
            style={{ backgroundColor: "var(--color-pawcare-cream)" }}
        >
            <div className="pointer-events-none absolute right-10 top-10 opacity-10">
                <PawPrint
                    className="h-24 w-24 rotate-12"
                    style={{ color: "var(--color-pawcare-brown)" }}
                    fill="currentColor"
                />
            </div>

            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <span
                            className="inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
                            style={{
                                backgroundColor: "var(--color-pawcare-olive)",
                                color: "var(--color-pawcare-white)",
                            }}
                        >
                            Pet Care Tips & Blog
                        </span>

                        <h2
                            className="mt-4 text-3xl font-bold leading-tight md:text-4xl"
                            style={{ color: "var(--color-pawcare-black)" }}
                        >
                            Helpful Guides for Pet Parents
                        </h2>

                        <p
                            className="mt-3 max-w-xl text-base leading-relaxed opacity-90"
                            style={{ color: "var(--color-pawcare-brown)" }}
                        >
                            Practical advice from our veterinarians on nutrition,
                            grooming, and preventive care.
                        </p>
                    </div>

                    <NavLink
                        to="/blogs"
                        className="inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.02]"
                        style={{
                            backgroundColor: "var(--color-pawcare-brown)",
                            color: "var(--color-pawcare-white)",
                        }}
                    >
                        View All Articles
                        <ArrowRight className="h-4 w-4" />
                    </NavLink>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="py-20 text-center">
                        <p className="text-pawcare-brown">Loading articles...</p>
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="py-16 text-center">
                        <p className="text-red-600">{error}</p>
                        <button
                            onClick={fetchBlogs}
                            className="mt-4 rounded-full bg-pawcare-brown px-5 py-2 text-white"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Empty */}
                {!loading && !error && blogs.length === 0 && (
                    <div className="py-20 text-center">
                        <PawPrint className="mx-auto h-10 w-10 text-pawcare-olive" />
                        <p className="mt-4 text-pawcare-brown">
                            No articles available yet.
                        </p>
                    </div>
                )}

                {/* Blog Cards */}
                {!loading && !error && blogs.length > 0 && (
                    <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {blogs.slice(0, 3).map((post, index) => (
                            <motion.article
                                key={post.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="group flex flex-col overflow-hidden rounded-3xl shadow-sm transition-shadow hover:shadow-md"
                                style={{
                                    backgroundColor: "var(--color-pawcare-white)",
                                }}
                            >
                                <div className="relative h-52 overflow-hidden">
                                    {post.coverImage ? (
                                        <img
                                            src={post.coverImage}
                                            alt={post.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center bg-pawcare-cream">
                                            <PawPrint className="h-12 w-12 text-pawcare-olive" />
                                        </div>
                                    )}

                                    <span
                                        className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold"
                                        style={{
                                            backgroundColor: "var(--color-pawcare-olive)",
                                            color: "var(--color-pawcare-white)",
                                        }}
                                    >
                                        Pet Care
                                    </span>
                                </div>

                                <div className="flex flex-1 flex-col p-6">
                                    <div
                                        className="flex items-center gap-2 text-xs opacity-75"
                                        style={{
                                            color: "var(--color-pawcare-brown)",
                                        }}
                                    >
                                        <Calendar className="h-3.5 w-3.5" />
                                        {formatDate(post.createdAt)}
                                    </div>

                                    <h3
                                        className="mt-3 text-lg font-bold leading-snug"
                                        style={{
                                            color: "var(--color-pawcare-black)",
                                        }}
                                    >
                                        {post.title}
                                    </h3>

                                    <p
                                        className="mt-2 flex-1 text-sm leading-relaxed opacity-85"
                                        style={{
                                            color: "var(--color-pawcare-brown)",
                                        }}
                                    >
                                        {post.excerpt}
                                    </p>

                                    <NavLink
                                        to={`/blogs/${post.id}`}
                                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80"
                                        style={{
                                            color: "var(--color-pawcare-olive)",
                                        }}
                                    >
                                        Read More
                                        <ArrowRight className="h-4 w-4" />
                                    </NavLink>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
