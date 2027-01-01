
import { useEffect, useMemo, useState } from "react";
import {
    Plus, Search, Stethoscope, Eye, Pencil, Trash2,
    Loader2, ImageOff,
} from "lucide-react";

import AddVetDialog from "../../components/admin/vets/AddVetDialog";
import DeleteConfirmDialog from "../../components/admin/DeleteConfirmDialog";

function AdminVeterinarians() {
    const [vets, setVets] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [showAddDialog, setShowAddDialog] = useState(false);
    const [editingVet, setEditingVet] = useState(null);
    const [selectedVet, setSelectedVet] = useState(null);
    const [deletingVet, setDeletingVet] = useState(null);

    const fetchVets = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch("/api/admin/vets");
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.statusMessage || "Failed to fetch vets.");
            }

            setVets(result.data || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVets();
    }, []);

    const filteredVets = useMemo(() => {
        const query = search.toLowerCase().trim();

        return vets.filter((vet) =>
            `${vet.name} ${vet.designation || ""}`
                .toLowerCase()
                .includes(query)
        );
    }, [vets, search]);

    const handleCreated = (vet) => {
        setVets((prev) => [vet, ...prev]);
    };

    const handleUpdated = (vet) => {
        setVets((prev) =>
            prev.map((item) => item.id === vet.id ? vet : item)
        );

        setSelectedVet((prev) =>
            prev?.id === vet.id ? vet : prev
        );
    };

    const handleDelete = async () => {
        const response = await fetch(
            `/api/admin/vets/${deletingVet.id}`,
            { method: "DELETE" }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.statusMessage || "Failed to deactivate veterinarian."
            );
        }

        setVets((prev) =>
            prev.map((vet) =>
                vet.id === deletingVet.id ? result.data : vet
            )
        );

        setSelectedVet((prev) =>
            prev?.id === deletingVet.id ? result.data : prev
        );
    };

    const activeCount = vets.filter((vet) => vet.isActive).length;
    const inactiveCount = vets.length - activeCount;

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-pawcare-brown">
                        Veterinarians
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage your veterinary team and profiles.
                    </p>
                </div>

                <button
                    onClick={() => setShowAddDialog(true)}
                    className="flex items-center justify-center gap-2 rounded-lg bg-pawcare-brown px-4 py-3 text-sm font-semibold text-white hover:opacity-90"
                >
                    <Plus size={18} />
                    Add Veterinarian
                </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <StatCard label="Total Veterinarians" value={vets.length} />
                <StatCard label="Active" value={activeCount} />
                <StatCard label="Inactive" value={inactiveCount} />
            </div>

            <div className="relative max-w-md">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search veterinarians..."
                    className="w-full rounded-lg border bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-pawcare-olive"
                />
            </div>

            {error && (
                <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                    {error}
                    <button
                        onClick={fetchVets}
                        className="ml-3 font-semibold underline"
                    >
                        Retry
                    </button>
                </div>
            )}

            {loading ? (
                <div className="flex justify-center py-16">
                    <Loader2 className="animate-spin text-pawcare-olive" size={30} />
                </div>
            ) : filteredVets.length === 0 ? (
                <div className="rounded-xl border bg-white py-16 text-center">
                    <Stethoscope className="mx-auto mb-3 text-gray-400" size={35} />
                    <p className="font-semibold text-gray-700">
                        No veterinarians found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                        Try another search or add a veterinarian.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto rounded-xl border bg-white">
                    <table className="w-full min-w-[750px] text-left text-sm">
                        <thead className="bg-pawcare-cream/40 text-pawcare-brown">
                            <tr>
                                <th className="px-5 py-4">Veterinarian</th>
                                <th className="px-5 py-4">Designation</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4 text-right">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y">
                            {filteredVets.map((vet) => (
                                <tr key={vet.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            {vet.image ? (
                                                <img
                                                    src={vet.image}
                                                    alt={vet.name}
                                                    className="h-11 w-11 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-pawcare-cream text-pawcare-brown">
                                                    <ImageOff size={18} />
                                                </div>
                                            )}

                                            <span className="font-semibold text-gray-800">
                                                {vet.name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-gray-600">
                                        {vet.designation || "—"}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                            vet.isActive
                                                ? "bg-green-100 text-green-700"
                                                : "bg-gray-100 text-gray-600"
                                        }`}>
                                            {vet.isActive ? "Active" : "Inactive"}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <ActionButton
                                                icon={Eye}
                                                label="View"
                                                onClick={() => setSelectedVet(vet)}
                                            />
                                            <ActionButton
                                                icon={Pencil}
                                                label="Edit"
                                                onClick={() => setEditingVet(vet)}
                                            />
                                            <ActionButton
                                                icon={Trash2}
                                                label="Deactivate"
                                                onClick={() => setDeletingVet(vet)}
                                                disabled={!vet.isActive}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showAddDialog && (
                <AddVetDialog
                    onClose={() => setShowAddDialog(false)}
                    onSuccess={handleCreated}
                />
            )}

            {editingVet && (
                <AddVetDialog
                    vet={editingVet}
                    onClose={() => setEditingVet(null)}
                    onSuccess={handleUpdated}
                />
            )}

            {deletingVet && (
                <DeleteConfirmDialog
                    title="Deactivate veterinarian?"
                    description="This veterinarian will no longer be available for new appointments. Existing appointment records will be preserved."
                    itemName={deletingVet.name}
                    confirmText="Deactivate"
                    onConfirm={handleDelete}
                    onClose={() => setDeletingVet(null)}
                />
            )}

            {selectedVet && (
                <VetDetailsDialog
                    vet={selectedVet}
                    onClose={() => setSelectedVet(null)}
                    onEdit={() => {
                        setEditingVet(selectedVet);
                        setSelectedVet(null);
                    }}
                />
            )}
        </div>
    );
}

function StatCard({ label, value }) {
    return (
        <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="mt-2 text-2xl font-bold text-pawcare-brown">
                {value}
            </p>
        </div>
    );
}

function ActionButton({ icon: Icon, label, onClick, disabled = false }) {
    return (
        <button
            type="button"
            title={label}
            aria-label={label}
            onClick={onClick}
            disabled={disabled}
            className="rounded-lg border p-2 text-gray-600 hover:bg-pawcare-cream disabled:cursor-not-allowed disabled:opacity-40"
        >
            <Icon size={16} />
        </button>
    );
}

function VetDetailsDialog({ vet, onClose, onEdit }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-pawcare-brown">
                        Veterinarian Details
                    </h2>
                    <button onClick={onClose} className="text-gray-500">
                        <span className="sr-only">Close</span>
                        ✕
                    </button>
                </div>

                <div className="text-center">
                    {vet.image ? (
                        <img
                            src={vet.image}
                            alt={vet.name}
                            className="mx-auto h-28 w-28 rounded-full object-cover"
                        />
                    ) : (
                        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-pawcare-cream text-pawcare-brown">
                            <Stethoscope size={35} />
                        </div>
                    )}

                    <h3 className="mt-4 text-lg font-bold text-gray-800">
                        {vet.name}
                    </h3>
                    <p className="mt-1 text-sm text-pawcare-olive">
                        {vet.designation || "Veterinarian"}
                    </p>
                </div>

                <div className="mt-6 border-t pt-5">
                    <p className="mb-2 text-sm font-semibold text-gray-700">
                        Biography
                    </p>
                    <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">
                        {vet.biography || "No biography added yet."}
                    </p>
                </div>

                <div className="mt-6 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="rounded-lg border px-4 py-2 text-sm"
                    >
                        Close
                    </button>
                    <button
                        onClick={onEdit}
                        className="rounded-lg bg-pawcare-brown px-4 py-2 text-sm font-semibold text-white"
                    >
                        Edit Veterinarian
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AdminVeterinarians;
