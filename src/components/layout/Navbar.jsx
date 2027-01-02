
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Calendar, Menu, X } from "lucide-react";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Our Vets", path: "/vets" },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact", path: "/contact" },
];

function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const closeMenu = () => setMobileOpen(false);

    return (
        <nav
            className={`sticky top-0 left-0 w-full z-50 relative bg-pawcare-cream/95 transition-all duration-300 ${scrolled
                ? "shadow-sm border-b border-[#E8DFD3] backdrop-blur-md"
                : ""
                }`}
        >
            {/* Main Navbar */}
            <div className="h-16 sm:h-20 w-full px-4 sm:px-6 flex items-center justify-between">

                {/* Logo */}
                <NavLink
                    to="/"
                    onClick={closeMenu}
                    className="flex items-center shrink-0"
                >
                    <img
                        src="/logo-main.png"
                        alt="Pawcare Logo"
                        className="h-20 sm:h-27 w-auto object-contain"
                    />
                </NavLink>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-6 lg:gap-8">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `relative text-sm font-medium transition-colors duration-300
                                after:absolute after:left-0 after:-bottom-1.5
                                after:h-0.5 after:bg-pawcare-olive
                                after:transition-all after:duration-300
                                ${isActive
                                    ? "text-pawcare-olive after:w-full font-semibold"
                                    : "text-[#4A2E1B] hover:text-pawcare-olive after:w-0 hover:after:w-full"
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                {/* CTA and Mobile Toggle */}
                <div className="flex items-center gap-3">
                    <NavLink
                        to="/book-appointment"
                        className="hidden sm:inline-flex items-center gap-2 bg-pawcare-brown hover:bg-[#4A2E1B] text-white px-4 lg:px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
                    >
                        <Calendar className="w-4 h-4" />
                        <span>Book Appointment</span>
                    </NavLink>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        className="md:hidden flex items-center justify-center p-2 rounded-lg text-pawcare-brown hover:bg-pawcare-olive/10 transition-colors"
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Menu className="w-6 h-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {mobileOpen && (
                <div className="absolute top-full left-0 w-full md:hidden bg-[#FAF5ED] border-t border-[#E8DFD3] shadow-xl z-50">
                    <div className="px-5 py-5 space-y-2">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive
                                        ? "bg-pawcare-olive/10 text-pawcare-olive"
                                        : "text-[#4A2E1B] hover:bg-pawcare-olive/10 hover:text-pawcare-olive"
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}

                        {/* Mobile Appointment Button */}
                        <NavLink
                            to="/book-appointment"
                            onClick={closeMenu}
                            className="flex items-center justify-center gap-2 w-full mt-4 bg-pawcare-brown hover:bg-[#4A2E1B] text-white px-5 py-3 rounded-full text-sm font-medium transition-colors"
                        >
                            <Calendar className="w-4 h-4" />
                            Book Appointment
                        </NavLink>
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
