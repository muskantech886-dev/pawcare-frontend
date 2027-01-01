
import { useEffect, useState } from "react";
import {
    Plus,
    Search,
    Stethoscope,
} from "lucide-react";

import AddServiceDialog from "../../components/admin/AddServiceDialog";

function AdminServices() {
    const [search, setSearch] = useState("");
    const [services, setServices] = useState([]);
    const [showAddDialog, setShowAddDialog] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function fetchServices() {
        try {
            setLoading(true);
            setError("");

            const response = await fetch("/api/admin/services", {
                credentials: "same-origin",
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.statusMessage || "Failed to load services."
                );
            }

            setServices(result.data);
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchServices();
    }, []);

    function handleServiceCreated(newService) {
        setServices((prev) => [newService, ...prev]);
    }

    const filteredServices = services.filter((service) =>
        `${service.title}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="space-y-7">
            {/* Heading */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-pawcare-black">
                        Services
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Manage the services offered by PAWCARE.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setShowAddDialog(true)}
                    className="flex items-center justify-center gap-2 bg-pawcare-brown hover:bg-pawcare-olive text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                    <Plus size={18} />
                    Add Service
                </button>
            </div>

            {/* Search */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="relative w-full sm:max-w-sm">
                    <Search
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search services..."
                        className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-gray-200 outline-none focus:border-pawcare-olive"
                    />
                </div>
            </section>

            {/* Services table */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-pawcare-black">
                        All Services
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                        Manage your service listings and availability.
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left">
                        <thead className="bg-[#FAFAF7] text-xs uppercase tracking-wider text-gray-500">
                            <tr>
                                <th className="px-6 py-4">Service</th>
                                <th className="px-6 py-4">Description</th>
                                <th className="px-6 py-4">Price</th>
                                <th className="px-6 py-4">Duration</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-6 py-16 text-center text-sm text-gray-500"
                                    >
                                        Loading services...
                                    </td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-6 py-16 text-center"
                                    >
                                        <p className="text-sm text-red-600">
                                            {error}
                                        </p>

                                        <button
                                            type="button"
                                            onClick={fetchServices}
                                            className="mt-3 text-sm font-semibold text-pawcare-olive"
                                        >
                                            Try again
                                        </button>
                                    </td>
                                </tr>
                            ) : filteredServices.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-6 py-16 text-center"
                                    >
                                        <Stethoscope
                                            size={36}
                                            className="mx-auto text-pawcare-olive"
                                        />

                                        <p className="font-semibold text-pawcare-black mt-4">
                                            {search
                                                ? "No matching services found"
                                                : "No services found"}
                                        </p>

                                        <p className="text-sm text-gray-500 mt-1">
                                            {search
                                                ? "Try another search term."
                                                : "Add your first service to get started."}
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                filteredServices.map((service) => (
                                    <tr
                                        key={service.id}
                                        className="border-t border-gray-100"
                                    >
                                        <td className="px-6 py-4">
                                            <p className="font-semibold text-sm text-pawcare-black">
                                                {service.title}
                                            </p>
                                        </td>

                                        <td className="px-6 py-4 text-sm text-gray-600 max-w-xs">
                                            {service.shortDescription}
                                        </td>

                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {service.price !== null
                                                ? `$${service.price}`
                                                : "—"}
                                        </td>

                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {service.duration
                                                ? `${service.duration} min`
                                                : "—"}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-semibold ${service.isActive
                                                    ? "bg-green-50 text-green-700"
                                                    : "bg-gray-100 text-gray-600"
                                                    }`}
                                            >
                                                {service.isActive
                                                    ? "Active"
                                                    : "Inactive"}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            —
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Add Service Dialog */}
            {showAddDialog && (
                <AddServiceDialog
                    onClose={() => setShowAddDialog(false)}
                    onSuccess={handleServiceCreated}
                />
            )}
        </div>
    );
}

export default AdminServices;
