import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { PawPrint, Calendar, ChevronDown, Menu, X } from "lucide-react";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services", hasDropdown: true },
    { name: "Our Vets", path: "/vets" },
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
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-[#FAF5ED]/95 backdrop-blur-sm ${scrolled ? "shadow-sm py-3 border-b border-[#E8DFD3]" : "py-4"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <NavLink to="/" className="flex items-center gap-2.5 group">
                    <img src="/logo-main.png" alt="logo" className="h-22 w-35" />
                </NavLink>

                {/* Desktop Navigation Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `relative flex items-center gap-1 text-sm font-medium transition-colors duration-300
                                after:absolute after:left-0 after:-bottom-1.5 after:h-0.5
                                after:bg-[#79A242] after:transition-all after:duration-300
                                ${isActive
                                    ? "text-[#79A242] after:w-full font-semibold"
                                    : "text-[#4A2E1B] hover:text-[#79A242] after:w-0 hover:after:w-full"
                                }`
                            }
                        >
                            <span>{link.name}</span>
                            {link.hasDropdown && (
                                <ChevronDown className="w-3.5 h-3.5 mt-0.5" />
                            )}
                        </NavLink>
                    ))}
                </div>

                {/* Right CTA + Mobile Toggle */}
                <div className="flex items-center gap-3">
                    <NavLink
                        to="/appointment"
                        className="hidden sm:inline-flex items-center gap-2 bg-[#694630] hover:bg-[#4A2E1B] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 shadow-sm"
                    >
                        <Calendar className="w-4 h-4" />
                        <span>Book Appointment</span>
                    </NavLink>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        className="md:hidden p-2 text-[#4A2E1B] hover:text-[#79A242] transition-colors"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Menu className="w-6 h-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden bg-[#FAF5ED] border-t border-[#E8DFD3] px-6 py-4 space-y-3">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            onClick={() => setMobileOpen(false)}
                            className={({ isActive }) =>
                                `flex items-center justify-between py-2 text-sm font-medium transition-colors ${isActive
                                    ? "text-[#79A242] font-semibold"
                                    : "text-[#4A2E1B] hover:text-[#79A242]"
                                }`
                            }
                        >
                            <span>{link.name}</span>
                            {link.hasDropdown && (
                                <ChevronDown className="w-4 h-4" />
                            )}
                        </NavLink>
                    ))}
                    <NavLink
                        to="/appointment"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-center gap-2 w-full bg-[#694630] hover:bg-[#4A2E1B] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
                    >
                        <Calendar className="w-4 h-4" />
                        <span>Book Appointment</span>
                    </NavLink>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
