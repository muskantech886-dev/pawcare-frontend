
import { useEffect, useMemo, useState } from "react";
import {
    Search,
    CalendarDays,
    Eye,
} from "lucide-react";

import AppointmentDetailsDialog from "../../components/admin/AppointmentDetailsDialog";

const filters = [
    "All",
    "Pending",
    "Approved",
    "Completed",
    "Cancelled",
    "Rejected",
];

function AdminAppointments() {
    const [appointments, setAppointments] = useState([]);
    const [activeFilter, setActiveFilter] = useState("All");
    const [search, setSearch] = useState("");
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [statusUpdating, setStatusUpdating] = useState(false);

    const fetchAppointments = async () => {
        try {
            setError("");
            const response = await fetch("/api/admin/appointments");
            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.statusMessage || "Failed to fetch appointments."
                );
            }

            setAppointments(result.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    const filteredAppointments = useMemo(() => {
        return appointments.filter((appointment) => {
            const matchesStatus =
                activeFilter === "All" ||
                appointment.status === activeFilter.toUpperCase();

            const query = search.toLowerCase();

            const matchesSearch = [
                appointment.ownerName,
                appointment.petName,
                appointment.email,
                appointment.phone,
                appointment.service?.title,
            ].some((value) =>
                value?.toLowerCase().includes(query)
            );

            return matchesStatus && matchesSearch;
        });
    }, [appointments, activeFilter, search]);

    const formatDate = (date) =>
        new Date(date).toLocaleDateString();

    const getStatusStyle = (status) => {
        const styles = {
            PENDING: "bg-yellow-100 text-yellow-700",
            APPROVED: "bg-blue-100 text-blue-700",
            COMPLETED: "bg-green-100 text-green-700",
            CANCELLED: "bg-gray-100 text-gray-600",
            REJECTED: "bg-red-100 text-red-700",
        };

        return styles[status] || "bg-gray-100 text-gray-600";
    };

    const handleStatusChange = async (appointmentId, status) => {
        setStatusUpdating(true);

        try {
            const response = await fetch(
                `/api/admin/appointments/${appointmentId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ status }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.statusMessage || "Failed to update appointment."
                );
            }

            setAppointments((prev) =>
                prev.map((item) =>
                    item.id === appointmentId ? result.data : item
                )
            );

            setSelectedAppointment(result.data);
        } finally {
            setStatusUpdating(false);
        }
    };

    return (
        <div className="space-y-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-pawcare-black">
                        Appointments
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage customer appointment requests.
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-pawcare-brown">
                    <CalendarDays size={18} />
                    {appointments.length} bookings
                </div>
            </div>

            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap gap-2">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${activeFilter === filter
                                    ? "bg-pawcare-brown text-white"
                                    : "bg-gray-50 text-gray-600 hover:bg-pawcare-cream"
                                    }`}
                            >
                                {filter}
                                {filter !== "All" && (
                                    <span className="ml-2">
                                        {appointments.filter(
                                            (item) =>
                                                item.status === filter.toUpperCase()
                                        ).length}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full lg:w-64">
                        <Search
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search appointments..."
                            className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-pawcare-olive"
                        />
                    </div>
                </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-pawcare-black">
                        All Appointments
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                        View and manage appointment records.
                    </p>
                </div>

                {loading ? (
                    <div className="p-12 text-center text-gray-500">
                        Loading appointments...
                    </div>
                ) : error ? (
                    <div className="p-12 text-center text-red-600">
                        {error}
                        <button
                            onClick={fetchAppointments}
                            className="ml-2 underline"
                        >
                            Retry
                        </button>
                    </div>
                ) : filteredAppointments.length === 0 ? (
                    <div className="p-12 text-center">
                        <CalendarDays
                            size={35}
                            className="mx-auto text-pawcare-olive"
                        />
                        <p className="mt-4 font-semibold text-pawcare-black">
                            No appointments found
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                            Try changing your search or filter.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] text-left">
                            <thead className="bg-[#FAFAF7] text-xs uppercase tracking-wider text-gray-500">
                                <tr>
                                    <th className="px-6 py-4">Booking ID</th>
                                    <th className="px-6 py-4">Customer / Pet</th>
                                    <th className="px-6 py-4">Service</th>
                                    <th className="px-6 py-4">Date & Time</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Action</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y">
                                {filteredAppointments.map((appointment) => (
                                    <tr key={appointment.id}>
                                        <td className="px-6 py-4 font-medium text-gray-600">
                                            #{appointment.id.slice(0, 8)}
                                        </td>

                                        <td className="px-6 py-4">
                                            <p className="font-semibold text-pawcare-black">
                                                {appointment.ownerName}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {appointment.petName}
                                            </p>
                                        </td>

                                        <td className="px-6 py-4 text-gray-600">
                                            {appointment.service?.title || "N/A"}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600">
                                            <p>{formatDate(appointment.preferredDate)}</p>
                                            <p className="text-xs text-gray-400">
                                                {appointment.preferredTime}
                                            </p>
                                        </td>

                                        <td className="px-6 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(appointment.status)}`}
                                            >
                                                {appointment.status}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() =>
                                                    setSelectedAppointment(appointment)
                                                }
                                                className="rounded-lg p-2 text-pawcare-brown hover:bg-pawcare-cream"
                                                title="View details"
                                            >
                                                <Eye size={17} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            {selectedAppointment && (
                <AppointmentDetailsDialog
                    appointment={selectedAppointment}
                    onClose={() => setSelectedAppointment(null)}
                    onStatusChange={handleStatusChange}
                    statusUpdating={statusUpdating}
                />
            )}


        </div>
    );
}

export default AdminAppointments;
