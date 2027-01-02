
import { useState } from "react";
import { Save } from "lucide-react";

export default function GeneralSettings({ settings, onSettingsChange }) {
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        onSettingsChange((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage("");
        setError("");

        try {
            const response = await fetch("/api/admin/settings", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(settings),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to save settings.");
            }

            setMessage("Clinic information updated successfully.");
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    const fields = [
        { name: "address", label: "Clinic Address", type: "textarea" },
        { name: "email", label: "Contact Email", type: "email" },
        { name: "phone", label: "Contact Phone", type: "tel" },
    ];

    return (
        <form onSubmit={handleSubmit} className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-pawcare-black">
                    General Settings
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Update your clinic's public contact information.
                </p>
            </div>

            <div className="space-y-5">
                {fields.map((field) => (
                    <div key={field.name}>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            {field.label}
                        </label>

                        {field.type === "textarea" ? (
                            <textarea
                                name={field.name}
                                value={settings[field.name]}
                                onChange={handleChange}
                                rows={3}
                                maxLength={500}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-pawcare-olive"
                            />
                        ) : (
                            <input
                                type={field.type}
                                name={field.name}
                                value={settings[field.name]}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-pawcare-olive"
                            />
                        )}
                    </div>
                ))}
            </div>

            {message && <p className="mt-4 text-sm text-green-600">{message}</p>}
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

            <button
                type="submit"
                disabled={saving}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-pawcare-brown px-5 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
            >
                <Save size={16} />
                {saving ? "Saving..." : "Save Changes"}
            </button>
        </form>
    );
}
