import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { ArrowRight, Calendar, Clock, PawPrint } from "lucide-react";

const blogPosts = [
    {
        id: 1,
        category: "Nutrition",
        title: "5 Daily Nutrition Tips for a Healthier, Happier Dog",
        excerpt:
            "Learn how balanced portions, fresh water, and the right nutrients support your dog's energy, coat, and long-term wellness.",
        date: "May 12, 2026",
        readTime: "4 min read",
        image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 2,
        category: "Preventive Care",
        title: "How Often Should Cats Visit the Vet for Checkups?",
        excerpt:
            "Routine wellness exams help catch subtle health changes early. Here is a simple schedule for kittens, adults, and senior cats.",
        date: "May 5, 2026",
        readTime: "3 min read",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 3,
        category: "Grooming",
        title: "Gentle At-Home Grooming Habits Between Clinic Visits",
        excerpt:
            "Keep your pet's coat, ears, and paws clean without stress using these veterinarian-approved brushing and bathing tips.",
        date: "April 28, 2026",
        readTime: "5 min read",
        image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80",
    },
];

export default function BlogSection() {
    return (
        <section
            className="relative overflow-hidden px-6 py-16 md:py-24"
            style={{ backgroundColor: "var(--color-pawcare-cream)" }}
        >
            {/* Decorative Paw Print */}
            <div className="pointer-events-none absolute right-10 top-10 opacity-10">
                <PawPrint
                    className="h-24 w-24 rotate-12"
                    style={{ color: "var(--color-pawcare-brown)" }}
                    fill="currentColor"
                />
            </div>

            <div className="mx-auto max-w-6xl">
                {/* Section Header */}
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <span
                            className="inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
                            style={{
                                backgroundColor: "var(--color-pawcare-olive)",
                                color: "var(--color-pawcare-white)",
                            }}
                        >
                            Pet Care Tips &amp; Blog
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
                            Practical advice from our veterinarians on nutrition, grooming, and
                            preventive care to keep your companions thriving.
                        </p>
                    </div>

                    <NavLink
                        to="/blog"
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

                {/* Blog Cards Grid */}
                <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {blogPosts.map((post, index) => (
                        <motion.article
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="group flex flex-col overflow-hidden rounded-3xl shadow-sm transition-shadow hover:shadow-md"
                            style={{ backgroundColor: "var(--color-pawcare-white)" }}
                        >
                            <div className="relative h-52 overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <span
                                    className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold"
                                    style={{
                                        backgroundColor: "var(--color-pawcare-olive)",
                                        color: "var(--color-pawcare-white)",
                                    }}
                                >
                                    {post.category}
                                </span>
                            </div>

                            <div className="flex flex-1 flex-col p-6">
                                <div
                                    className="flex items-center gap-4 text-xs opacity-75"
                                    style={{ color: "var(--color-pawcare-brown)" }}
                                >
                                    <span className="inline-flex items-center gap-1">
                                        <Calendar className="h-3.5 w-3.5" />
                                        {post.date}
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                        <Clock className="h-3.5 w-3.5" />
                                        {post.readTime}
                                    </span>
                                </div>

                                <h3
                                    className="mt-3 text-lg font-bold leading-snug"
                                    style={{ color: "var(--color-pawcare-black)" }}
                                >
                                    {post.title}
                                </h3>

                                <p
                                    className="mt-2 flex-1 text-sm leading-relaxed opacity-85"
                                    style={{ color: "var(--color-pawcare-brown)" }}
                                >
                                    {post.excerpt}
                                </p>

                                <NavLink
                                    to={`/blog/${post.id}`}
                                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80"
                                    style={{ color: "var(--color-pawcare-olive)" }}
                                >
                                    Read More
                                    <ArrowRight className="h-4 w-4" />
                                </NavLink>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
