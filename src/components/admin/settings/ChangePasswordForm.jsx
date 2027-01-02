
import { useState } from "react";
import { LockKeyhole } from "lucide-react";

const initialForm = {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
};

export default function ChangePasswordForm() {
    const [form, setForm] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");
        setError("");

        try {
            const response = await fetch("/api/admin/settings/password", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to change password.");
            }

            setMessage("Password changed successfully.");
            setForm(initialForm);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const fields = [
        { name: "currentPassword", label: "Current Password" },
        { name: "newPassword", label: "New Password" },
        { name: "confirmPassword", label: "Confirm New Password" },
    ];

    return (
        <form onSubmit={handleSubmit} className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-6">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-pawcare-black">
                    <LockKeyhole size={19} />
                    Change Password
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Use a strong password with at least 12 characters.
                </p>
            </div>

            <div className="max-w-xl space-y-5">
                {fields.map((field) => (
                    <div key={field.name}>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            {field.label}
                        </label>

                        <input
                            type="password"
                            name={field.name}
                            value={form[field.name]}
                            onChange={handleChange}
                            required
                            autoComplete={
                                field.name === "currentPassword"
                                    ? "current-password"
                                    : "new-password"
                            }
                            minLength={field.name === "currentPassword" ? 1 : 6}
                            maxLength={128}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-pawcare-olive"
                        />
                    </div>
                ))}
            </div>

            {message && <p className="mt-4 text-sm text-green-600">{message}</p>}
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

            <button
                type="submit"
                disabled={loading}
                className="mt-6 rounded-lg bg-pawcare-brown px-5 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
            >
                {loading ? "Updating..." : "Update Password"}
            </button>
        </form>
    );
}
