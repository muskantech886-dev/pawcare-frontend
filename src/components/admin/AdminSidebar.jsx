
import { NavLink } from "react-router-dom";
import {
    PawPrint,
    LayoutDashboard,
    CalendarDays,
    Stethoscope,
    Users,
    Settings,
    LogOut,
    FileText,
} from "lucide-react";

const navigation = [
    {
        label: "Dashboard",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "Appointments",
        path: "/admin/appointments",
        icon: CalendarDays,
    },
    {
        label: "Services",
        path: "/admin/services",
        icon: Stethoscope,
    },
    {
        label: "Veterinarians",
        path: "/admin/veterinarians",
        icon: Users,
    },
    {
        label: "Blogs",
        path: "/admin/blogs",
        icon: FileText,
    }
];

function AdminSidebar({ onClose, onLogout }) {
    return (
        <aside className="h-full w-64 bg-pawcare-brown text-white flex flex-col">
            {/* Brand */}
            <div className="h-20 px-6 flex items-center gap-3 border-b border-white/10">
                <PawPrint size={28} />
                <span className="text-xl font-bold tracking-wide">
                    PAWCARE
                </span>
            </div>

            {/* Navigation */}
            <div className="px-4 py-7">
                <p className="text-xs uppercase tracking-widest text-white/50 px-3 mb-4">
                    Main Menu
                </p>

                <nav className="space-y-2">
                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end
                                onClick={onClose}
                                className={({ isActive }) =>
                                    `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${isActive
                                        ? "bg-pawcare-olive text-white"
                                        : "text-white/75 hover:bg-white/10 hover:text-white"
                                    }`
                                }
                            >
                                <Icon size={19} />
                                {item.label}
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            {/* Bottom actions */}
            <div className="mt-auto p-4 border-t border-white/10">
                <NavLink
                    to="/admin/settings"
                    onClick={onClose}
                    className="w-full flex items-center gap-3 px-4 py-3 text-white/75 hover:text-white hover:bg-white/10 rounded-xl text-sm"
                >
                    <Settings size={19} />
                    Settings
                </NavLink>

                <button
                    type="button"
                    onClick={onLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-white/75 hover:text-white hover:bg-white/10 rounded-xl text-sm"
                >
                    <LogOut size={19} />
                    Logout
                </button>
            </div>
        </aside>
    );
}

export default AdminSidebar;
