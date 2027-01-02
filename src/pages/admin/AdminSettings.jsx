import { useEffect, useState } from "react";
import GeneralSettings from "../../components/admin/settings/GeneralSettings";
import ChangePasswordForm from "../../components/admin/settings/ChangePasswordForm";

export default function AdminSettings() {
    const [settings, setSettings] = useState({
        address: "",
        email: "",
        phone: "",
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchSettings() {
            try {
                const response = await fetch("/api/admin/settings");
                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || "Failed to load settings.");
                }

                setSettings({
                    address: result.data?.address ?? "",
                    email: result.data?.email ?? "",
                    phone: result.data?.phone ?? "",
                });
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchSettings();
    }, []);

    if (loading) {
        return <div className="p-6">Loading settings...</div>;
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-pawcare-black">
                    Settings
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Manage your clinic information and account security.
                </p>
            </div>

            {error && (
                <p className="text-sm text-red-600">{error}</p>
            )}

            <GeneralSettings
                settings={settings}
                onSettingsChange={setSettings}
            />

            <ChangePasswordForm />
        </div>
    );
}