
import { Bell, Menu, PawPrint } from "lucide-react";

function AdminHeader({ onMenuClick }) {
    return (
        <header className="h-20 bg-white border-b border-gray-100 px-5 sm:px-8 flex items-center justify-between sticky top-0 z-30">
            {/* Left section */}
            <div className="flex items-center gap-4">
                <button
                    type="button"
                    onClick={onMenuClick}
                    className="lg:hidden text-pawcare-brown"
                    aria-label="Open sidebar"
                >
                    <Menu size={24} />
                </button>

                <div>
                    <div className="flex items-center gap-2">
                        <PawPrint
                            size={19}
                            className="text-pawcare-olive hidden sm:block"
                        />

                        <h1 className="text-xl sm:text-2xl font-bold text-pawcare-black">
                            Admin Panel
                        </h1>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-500 hidden sm:block">
                        Manage your PAWCARE operations
                    </p>
                </div>
            </div>

            {/* Right section */}
            <div className="flex items-center gap-4 sm:gap-5">

                <div className="flex items-center gap-3 border-l pl-4 sm:pl-5 border-gray-200">
                    <div className="w-10 h-10 rounded-full bg-pawcare-cream flex items-center justify-center text-pawcare-brown font-bold">
                        A
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-sm font-semibold text-pawcare-black">
                            Administrator
                        </p>

                        <p className="text-xs text-gray-500">
                            Admin
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default AdminHeader;
