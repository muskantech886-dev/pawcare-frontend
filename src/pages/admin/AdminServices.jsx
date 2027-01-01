import { useEffect, useState } from "react";
import {
    Plus,
    Search,
    Stethoscope,
    Eye,
    X,
    ImageOff,
    Pencil,
    Trash2,
    Loader2,
} from "lucide-react";

import AddServiceDialog from "../../components/admin/AddServiceDialog";
import DeleteConfirmDialog from "../../components/admin/DeleteConfirmDialog";

function AdminServices() {
    const [search, setSearch] = useState("");
    const [services, setServices] = useState([]);
    const [showAddDialog, setShowAddDialog] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [selectedService, setSelectedService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState("");
    const [deletingService, setDeletingService] = useState(null);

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
        setShowAddDialog(false);
    }

    function handleServiceUpdated(updatedService) {
        setServices((prev) =>
            prev.map((service) =>
                service.id === updatedService.id
                    ? updatedService
                    : service
            )
        );

        setEditingService(null);
        setSelectedService(updatedService);
    }

    async function handleDelete() {
        const service = deletingService;

        const response = await fetch(
            `/api/admin/services/${service.id}`,
            {
                method: "DELETE",
                credentials: "same-origin",
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.statusMessage || "Failed to deactivate service."
            );
        }

        setServices((prev) =>
            prev.map((item) =>
                item.id === service.id
                    ? { ...item, isActive: false }
                    : item
            )
        );

        setSelectedService((prev) =>
            prev?.id === service.id
                ? { ...prev, isActive: false }
                : prev
        );

        setDeletingService(null);
    }

    const filteredServices = services.filter((service) =>
        service.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-7">
            {/* Page heading */}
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
                    <table className="w-full min-w-[950px] text-left">
                        <thead className="bg-[#FAFAF7] text-xs uppercase tracking-wider text-gray-500">
                            <tr>
                                <th className="px-6 py-4">Image</th>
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
                                        colSpan="7"
                                        className="px-6 py-16 text-center text-sm text-gray-500"
                                    >
                                        Loading services...
                                    </td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td
                                        colSpan="7"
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
                                        colSpan="7"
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
                                        className="border-t border-gray-100 hover:bg-[#FAFAF7]/60 transition"
                                    >
                                        {/* Image */}
                                        <td className="px-6 py-4">
                                            {service.image ? (
                                                <img
                                                    src={service.image}
                                                    alt={service.title}
                                                    className="w-16 h-14 rounded-lg object-cover border border-gray-200"
                                                />
                                            ) : (
                                                <div className="w-16 h-14 rounded-lg bg-gray-100 flex items-center justify-center">
                                                    <ImageOff
                                                        size={20}
                                                        className="text-gray-400"
                                                    />
                                                </div>
                                            )}
                                        </td>

                                        {/* Service */}
                                        <td className="px-6 py-4">
                                            <p className="font-semibold text-sm text-pawcare-black">
                                                {service.title}
                                            </p>
                                        </td>

                                        {/* Description */}
                                        <td className="px-6 py-4 text-sm text-gray-600 max-w-xs">
                                            <p className="line-clamp-2">
                                                {service.shortDescription}
                                            </p>
                                        </td>

                                        {/* Price */}
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {service.price !== null &&
                                                service.price !== undefined
                                                ? `$${service.price}`
                                                : "—"}
                                        </td>

                                        {/* Duration */}
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {service.duration
                                                ? `${service.duration} min`
                                                : "—"}
                                        </td>

                                        {/* Status */}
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

                                        {/* Actions */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedService(
                                                            service
                                                        )
                                                    }
                                                    title="View service"
                                                    className="p-2 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100 transition"
                                                >
                                                    <Eye size={16} />
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setEditingService(
                                                            service
                                                        )
                                                    }
                                                    title="Edit service"
                                                    className="p-2 rounded-lg text-pawcare-brown bg-pawcare-cream/60 hover:bg-pawcare-cream transition"
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => setDeletingService(service)}
                                                    disabled={
                                                        deletingId ===
                                                        service.id ||
                                                        !service.isActive
                                                    }
                                                    title={
                                                        service.isActive
                                                            ? "Deactivate service"
                                                            : "Already inactive"
                                                    }
                                                    className="p-2 rounded-lg text-red-600 bg-red-50 hover:bg-red-100 transition disabled:opacity-40 disabled:cursor-not-allowed"
                                                >
                                                    {deletingId ===
                                                        service.id ? (
                                                        <Loader2
                                                            size={16}
                                                            className="animate-spin"
                                                        />
                                                    ) : (
                                                        <Trash2 size={16} />
                                                    )}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* View service details */}
            {selectedService && (
                <div
                    className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
                    onClick={() => setSelectedService(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        className="relative bg-white rounded-2xl overflow-hidden w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between p-5 border-b">
                            <h3 className="text-lg font-bold text-pawcare-black">
                                Service Details
                            </h3>

                            <button
                                type="button"
                                onClick={() => setSelectedService(null)}
                                className="p-2 rounded-lg hover:bg-gray-100"
                                aria-label="Close service details"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {selectedService.image ? (
                            <img
                                src={selectedService.image}
                                alt={selectedService.title}
                                className="w-full h-64 object-cover bg-gray-50"
                            />
                        ) : (
                            <div className="w-full h-40 bg-gray-100 flex items-center justify-center">
                                <ImageOff
                                    size={36}
                                    className="text-gray-400"
                                />
                            </div>
                        )}

                        <div className="p-5 sm:p-6 space-y-5">
                            <div>
                                <h4 className="text-xl font-bold text-pawcare-black">
                                    {selectedService.title}
                                </h4>

                                <p className="text-sm text-gray-500 mt-2">
                                    {selectedService.shortDescription}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="rounded-xl bg-gray-50 p-4">
                                    <p className="text-xs text-gray-500">
                                        Price
                                    </p>
                                    <p className="font-bold text-pawcare-black mt-1">
                                        {selectedService.price
                                            ? `$${selectedService.price}`
                                            : "Not specified"}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-gray-50 p-4">
                                    <p className="text-xs text-gray-500">
                                        Duration
                                    </p>
                                    <p className="font-bold text-pawcare-black mt-1">
                                        {selectedService.duration
                                            ? `${selectedService.duration} minutes`
                                            : "Not specified"}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <h5 className="font-semibold text-pawcare-black mb-2">
                                    Full Description
                                </h5>
                                <p className="text-sm text-gray-600 whitespace-pre-line">
                                    {selectedService.description}
                                </p>
                            </div>

                            <div>
                                <h5 className="font-semibold text-pawcare-black mb-3">
                                    Service Highlights
                                </h5>

                                <ul className="space-y-2">
                                    {selectedService.highlights?.map(
                                        (highlight, index) => (
                                            <li
                                                key={index}
                                                className="flex items-start gap-2 text-sm text-gray-600"
                                            >
                                                <span className="text-pawcare-olive font-bold">
                                                    ✓
                                                </span>
                                                {highlight}
                                            </li>
                                        )
                                    )}
                                </ul>
                            </div>

                            <div>
                                <span
                                    className={`px-3 py-1 rounded-full text-xs font-semibold ${selectedService.isActive
                                        ? "bg-green-50 text-green-700"
                                        : "bg-gray-100 text-gray-600"
                                        }`}
                                >
                                    {selectedService.isActive
                                        ? "Active"
                                        : "Inactive"}
                                </span>
                            </div>

                            <div className="flex justify-end border-t pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditingService(selectedService);
                                        setSelectedService(null);
                                    }}
                                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-pawcare-brown text-white text-sm font-semibold hover:bg-pawcare-olive transition"
                                >
                                    <Pencil size={16} />
                                    Edit Service
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Add service dialog */}
            {showAddDialog && (
                <AddServiceDialog
                    onClose={() => setShowAddDialog(false)}
                    onSuccess={handleServiceCreated}
                />
            )}

            {/* Edit service dialog */}
            {editingService && (
                <AddServiceDialog
                    service={editingService}
                    onClose={() => setEditingService(null)}
                    onSuccess={handleServiceUpdated}
                />
            )}

            {deletingService && (
                <DeleteConfirmDialog
                    title="Deactivate service?"
                    description="This service will no longer be available for new appointments. Existing appointment records will be preserved."
                    itemName={deletingService.title}
                    confirmText="Deactivate"
                    onConfirm={handleDelete}
                    onClose={() => setDeletingService(null)}
                />
            )}
        </div>
    );
}

export default AdminServices;