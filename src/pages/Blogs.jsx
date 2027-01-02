
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

function Blogs() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await fetch("/api/blogs");
                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.statusMessage || "Unable to load blogs.");
                }

                setBlogs(result.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
        });

    return (
        <main className="bg-white">
            {/* Hero */}
            <section className="bg-pawcare-cream px-6 py-20 md:py-28">
                <div className="max-w-7xl mx-auto text-center">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-pawcare-olive">
                        <BookOpen size={17} />
                        PAWCARE JOURNAL
                    </span>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-5 text-4xl md:text-6xl font-bold text-pawcare-brown"
                    >
                        Stories, Tips & <br className="hidden sm:block" />
                        Better Pet Care
                    </motion.h1>

                    <p className="mt-6 max-w-2xl mx-auto text-gray-600 leading-relaxed">
                        Helpful advice, expert insights and simple ways to
                        keep your furry friends happy, healthy and thriving.
                    </p>
                </div>
            </section>

            {/* Blog listing */}
            <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
                <div className="mb-10">
                    <p className="text-sm font-semibold text-pawcare-olive uppercase tracking-widest">
                        Explore our articles
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-pawcare-black">
                        Latest from PAWCARE
                    </h2>
                </div>

                {loading ? (
                    <div className="py-20 text-center text-gray-500">
                        Loading articles...
                    </div>
                ) : error ? (
                    <div className="py-20 text-center text-red-600">
                        {error}
                    </div>
                ) : blogs.length === 0 ? (
                    <div className="py-20 text-center">
                        <BookOpen size={40} className="mx-auto text-pawcare-olive" />
                        <h3 className="mt-4 text-xl font-semibold text-pawcare-brown">
                            No articles yet
                        </h3>
                        <p className="mt-2 text-gray-500">
                            Check back soon for helpful pet care advice.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogs.map((blog, index) => (
                            <motion.article
                                key={blog.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08 }}
                                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl transition-shadow"
                            >
                                <Link to={`/blogs/${blog.id}`}>
                                    <div className="aspect-[16/10] overflow-hidden bg-pawcare-cream">
                                        {blog.coverImage ? (
                                            <img
                                                src={blog.coverImage}
                                                alt={blog.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <BookOpen
                                                    size={40}
                                                    className="text-pawcare-olive"
                                                />
                                            </div>
                                        )}
                                    </div>
                                </Link>

                                <div className="p-6">
                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                        <CalendarDays size={14} />
                                        {formatDate(blog.createdAt)}
                                    </div>

                                    <h3 className="mt-4 text-xl font-bold text-pawcare-brown line-clamp-2 group-hover:text-pawcare-olive transition-colors">
                                        {blog.title}
                                    </h3>

                                    <p className="mt-3 text-sm text-gray-600 leading-relaxed line-clamp-3">
                                        {blog.excerpt || "Discover helpful tips and insights for taking better care of your pet."}
                                    </p>

                                    <Link
                                        to={`/blogs/${blog.id}`}
                                        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-pawcare-olive hover:gap-3 transition-all"
                                    >
                                        Read Article
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

export default Blogs;
