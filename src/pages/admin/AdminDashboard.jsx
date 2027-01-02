import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    CalendarDays,
    Clock3,
    CheckCircle2,
    Stethoscope,
    ArrowUpRight,
} from "lucide-react";

const statsConfig = [
    {
        title: "Total Appointments",
        key: "totalAppointments",
        description: "All booking records",
        icon: CalendarDays,
    },
    {
        title: "Pending Requests",
        key: "pendingAppointments",
        description: "Awaiting confirmation",
        icon: Clock3,
    },
    {
        title: "Completed",
        key: "completedAppointments",
        description: "Completed appointments",
        icon: CheckCircle2,
    },
    {
        title: "Total Services",
        key: "totalServices",
        description: "Available services",
        icon: Stethoscope,
    },
];

function AdminDashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await fetch("/api/admin/dashboard", {
                    credentials: "same-origin",
                });

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.statusMessage ||
                        result.message ||
                        "Failed to load dashboard."
                    );
                }

                setDashboard(result.data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) {
        return (
            <div className="py-20 text-center text-gray-500">
                Loading dashboard...
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-5 rounded-xl bg-red-50 text-red-600">
                {error}
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Heading */}
            <div>
                <h2 className="text-2xl font-bold text-pawcare-black">
                    Overview
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                    Here's what's happening at PAWCARE.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {statsConfig.map((stat, index) => {
                    const Icon = stat.icon;

                    return (
                        <motion.div
                            key={stat.key}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.08 }}
                            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
                        >
                            <div className="flex items-center justify-between mb-5">
                                <div className="w-11 h-11 rounded-xl bg-pawcare-cream flex items-center justify-center text-pawcare-brown">
                                    <Icon size={21} />
                                </div>

                                <ArrowUpRight
                                    size={18}
                                    className="text-gray-400"
                                />
                            </div>

                            <p className="text-sm text-gray-500">
                                {stat.title}
                            </p>

                            <h3 className="text-3xl font-bold text-pawcare-black mt-1">
                                {dashboard.stats[stat.key]}
                            </h3>

                            <p className="text-xs text-gray-500 mt-2">
                                {stat.description}
                            </p>
                        </motion.div>
                    );
                })}
            </div>

            {/* Recent Appointments */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-pawcare-black">
                        Recent Appointments
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                        Your latest appointment requests.
                    </p>
                </div>

                {dashboard.recentAppointments.length === 0 ? (
                    <div className="border-t border-gray-100 px-6 py-14 text-center">
                        <CalendarDays
                            size={30}
                            className="mx-auto text-pawcare-brown"
                        />
                        <h4 className="font-semibold mt-4">
                            No appointments yet
                        </h4>
                        <p className="text-sm text-gray-500 mt-2">
                            New appointment requests will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500">
                                <tr>
                                    <th className="px-6 py-4">Owner</th>
                                    <th className="px-6 py-4">Pet</th>
                                    <th className="px-6 py-4">Service</th>
                                    <th className="px-6 py-4">Status</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {dashboard.recentAppointments.map(
                                    (appointment) => (
                                        <tr key={appointment.id}>
                                            <td className="px-6 py-4 font-medium">
                                                {appointment.ownerName}
                                            </td>

                                            <td className="px-6 py-4">
                                                {appointment.petName}
                                            </td>

                                            <td className="px-6 py-4">
                                                {appointment.service?.name || "—"}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-pawcare-cream text-pawcare-brown">
                                                    {appointment.status}
                                                </span>
                                            </td>
                                        </tr>
                                    )
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
}

export default AdminDashboard;