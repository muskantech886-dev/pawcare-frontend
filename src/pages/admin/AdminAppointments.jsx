
import { useState } from "react";
import {
    Search,
    CalendarDays,
    Eye,
    Filter,
} from "lucide-react";

import AppointmentDetailsDialog from "../../components/admin/AppointmentDetailsDialog";

const filters = ["All", "Pending", "Confirmed", "Completed", "Cancelled"];

function AdminAppointments() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [search, setSearch] = useState("");
    const [selectedAppointment, setSelectedAppointment] = useState(null);

    const handleStatusChange = (appointmentId, status) => {
        // Backend integration will be added later.
        console.log("Status change:", appointmentId, status);
    };

    return (
        <div className="space-y-7">
            {/* Page heading */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-pawcare-black">
                        Appointments
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Manage customer appointment requests.
                    </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-pawcare-brown bg-white border border-gray-200 rounded-xl px-4 py-3">
                    <CalendarDays size={18} />
                    All bookings
                </div>
            </div>

            {/* Filters and search */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeFilter === filter
                                        ? "bg-pawcare-brown text-white"
                                        : "bg-gray-50 text-gray-600 hover:bg-pawcare-cream"
                                    }`}
                            >
                                {filter}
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
                            className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-gray-200 outline-none focus:border-pawcare-olive"
                        />
                    </div>
                </div>
            </section>

            {/* Appointment table */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-pawcare-black">
                        All Appointments
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                        Appointment records will appear here.
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left">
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

                        <tbody>
                            <tr>
                                <td colSpan="6" className="px-6 py-16 text-center">
                                    <CalendarDays
                                        size={35}
                                        className="mx-auto text-pawcare-olive"
                                    />

                                    <p className="font-semibold text-pawcare-black mt-4">
                                        No appointments loaded
                                    </p>

                                    <p className="text-sm text-gray-500 mt-1">
                                        Connect the appointment API to display records.
                                    </p>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Appointment details dialog */}
            {selectedAppointment && (
                <AppointmentDetailsDialog
                    appointment={selectedAppointment}
                    onClose={() => setSelectedAppointment(null)}
                    onStatusChange={handleStatusChange}
                />
            )}
        </div>
    );
}

export default AdminAppointments;
