
import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, LockKeyhole, Mail, PawPrint } from "lucide-react";

function AdminLogin() {
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isSubmitting) return;

        setIsSubmitting(true);
        setError("");

        try {
            const response = await fetch("/api/admin/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "same-origin",
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.statusMessage ||
                    result.message ||
                    "Unable to sign in. Please try again."
                );
            }

            window.location.assign("/admin/dashboard");
        } catch (error) {
            setError(error.message || "Something went wrong.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-screen bg-pawcare-cream flex items-center justify-center px-4 py-12">
            <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md"
            >
                <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-10">
                    {/* Branding */}
                    <div className="text-center mb-8">
                        <div className="mx-auto mb-5 w-16 h-16 rounded-2xl bg-pawcare-brown flex items-center justify-center">
                            <PawPrint size={34} className="text-white" />
                        </div>

                        <h1 className="text-3xl font-bold text-pawcare-brown">
                            PAWCARE
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Administrative Portal
                        </p>
                    </div>

                    <div className="mb-7">
                        <h2 className="text-2xl font-bold text-pawcare-black">
                            Welcome back!
                        </h2>
                        <p className="text-gray-500 text-sm mt-2">
                            Sign in to manage your pet care operations.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-semibold mb-2 text-pawcare-black"
                            >
                                Email address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="admin@example.com"
                                    autoComplete="username"
                                    required
                                    className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none focus:border-pawcare-olive focus:ring-2 focus:ring-pawcare-olive/20 transition"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-semibold mb-2 text-pawcare-black"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <LockKeyhole
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                    className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-12 outline-none focus:border-pawcare-olive focus:ring-2 focus:ring-pawcare-olive/20 transition"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pawcare-brown"
                                >
                                    {showPassword ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <p
                                role="alert"
                                className="text-sm text-red-600 bg-red-50 rounded-lg p-3"
                            >
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full rounded-xl bg-pawcare-brown text-white font-semibold py-3.5 hover:bg-pawcare-olive transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? "Signing in..." : "Sign In to Dashboard"}
                        </button>
                    </form>

                    <p className="text-center text-xs text-gray-400 mt-8">
                        Secure administrator access only.
                    </p>
                </div>

                <p className="text-center text-sm text-pawcare-brown/70 mt-6">
                    © {new Date().getFullYear()} PAWCARE. All rights reserved.
                </p>
            </motion.div>
        </main>
    );
}

export default AdminLogin;
