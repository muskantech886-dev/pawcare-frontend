
import { useState } from "react";
import {
    Plus,
    Search,
    Users,
    Pencil,
    Trash2,
    Eye,
    EyeOff,
} from "lucide-react";

function AdminVeterinarians() {
    const [search, setSearch] = useState("");

    return (
        <div className="space-y-7">
            {/* Heading */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-pawcare-black">
                        Veterinarians
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Manage your veterinary team and their profiles.
                    </p>
                </div>

                <button
                    type="button"
                    className="flex items-center justify-center gap-2 bg-pawcare-brown hover:bg-pawcare-olive text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                    <Plus size={18} />
                    Add Veterinarian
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
                        placeholder="Search veterinarians..."
                        className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-gray-200 outline-none focus:border-pawcare-olive"
                    />
                </div>
            </section>

            {/* Veterinarians table */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-pawcare-black">
                        All Veterinarians
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                        Manage veterinarian details and availability.
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left">
                        <thead className="bg-[#FAFAF7] text-xs uppercase tracking-wider text-gray-500">
                            <tr>
                                <th className="px-6 py-4">Veterinarian</th>
                                <th className="px-6 py-4">Specialization</th>
                                <th className="px-6 py-4">Experience</th>
                                <th className="px-6 py-4">Email</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td colSpan="6" className="px-6 py-16 text-center">
                                    <Users
                                        size={36}
                                        className="mx-auto text-pawcare-olive"
                                    />

                                    <p className="font-semibold text-pawcare-black mt-4">
                                        No veterinarians loaded
                                    </p>

                                    <p className="text-sm text-gray-500 mt-1">
                                        Connect the veterinarians API to manage your team.
                                    </p>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

export default AdminVeterinarians;
