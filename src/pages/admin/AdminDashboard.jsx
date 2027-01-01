
import { motion } from "framer-motion";
import {
    CalendarDays,
    Clock3,
    CheckCircle2,
    Stethoscope,
    ArrowUpRight,
} from "lucide-react";

const stats = [
    {
        title: "Total Appointments",
        value: "—",
        description: "All booking records",
        icon: CalendarDays,
    },
    {
        title: "Pending Requests",
        value: "—",
        description: "Awaiting confirmation",
        icon: Clock3,
    },
    {
        title: "Completed",
        value: "—",
        description: "Completed appointments",
        icon: CheckCircle2,
    },
    {
        title: "Total Services",
        value: "—",
        description: "Available services",
        icon: Stethoscope,
    },
];

function AdminDashboard() {
    return (
        <div className="space-y-8">
            {/* Page heading */}
            <div>
                <h2 className="text-2xl font-bold text-pawcare-black">
                    Overview
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                    Here's what's happening at PAWCARE.
                </p>
            </div>

            {/* Statistics cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;

                    return (
                        <motion.div
                            key={stat.title}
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
                                {stat.value}
                            </h3>

                            <p className="text-xs text-gray-500 mt-2">
                                {stat.description}
                            </p>
                        </motion.div>
                    );
                })}
            </div>

            {/* Recent appointments */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-pawcare-black">
                        Recent Appointments
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                        Your latest appointment requests will appear here.
                    </p>
                </div>

                <div className="border-t border-gray-100 px-6 py-14 text-center">
                    <div className="w-14 h-14 mx-auto rounded-full bg-pawcare-cream flex items-center justify-center text-pawcare-brown">
                        <CalendarDays size={25} />
                    </div>

                    <h4 className="text-base font-semibold text-pawcare-black mt-4">
                        No appointment data loaded
                    </h4>

                    <p className="text-sm text-gray-500 mt-2 max-w-sm mx-auto">
                        Appointment records will appear here when we connect the dashboard to the database.
                    </p>
                </div>
            </section>
        </div>
    );
}

export default AdminDashboard;
