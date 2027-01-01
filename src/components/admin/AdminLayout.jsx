
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { X } from "lucide-react";

import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

function AdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            const response = await fetch("/api/admin/logout", {
                method: "POST",
                credentials: "same-origin",
            });

            if (!response.ok) {
                throw new Error("Logout failed");
            }

            navigate("/admin/login", { replace: true });
        } catch (error) {
            console.error("Logout error:", error);
        }
    };

    return (
        <div className="min-h-screen bg-[#F7F7F2] flex">
            {/* Desktop sidebar */}
            <div className="hidden lg:block sticky top-0 h-screen shrink-0">
                <AdminSidebar onLogout={handleLogout} />
            </div>

            {/* Mobile sidebar */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label="Close sidebar overlay"
                        onClick={() => setSidebarOpen(false)}
                        className="absolute inset-0 bg-black/40"
                    />

                    <div className="relative h-full w-64">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(false)}
                            aria-label="Close sidebar"
                            className="absolute top-5 right-3 z-10 text-white"
                        >
                            <X size={22} />
                        </button>

                        <AdminSidebar
                            onClose={() => setSidebarOpen(false)}
                            onLogout={handleLogout}
                        />
                    </div>
                </div>
            )}

            {/* Main section */}
            <div className="flex-1 min-w-0">
                <AdminHeader
                    onMenuClick={() => setSidebarOpen(true)}
                />

                <main className="p-5 sm:p-8 max-w-7xl mx-auto w-full">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;
