
import { MapPin, Phone, Mail, PawPrint, } from 'lucide-react';
import { FaYoutube, FaFacebookSquare, FaInstagram } from "react-icons/fa";

function Footer() {
    return (
        <footer className="bg-pawcare-brown text-white">

            <div className="relative max-w-7xl mx-auto px-6 py-16">

                {/* Decorative Paw Prints */}

                {/* Paw Print 1 */}
                <div className="absolute top-8 right-10 z-0 opacity-30 pointer-events-none">
                    <PawPrint className="w-10 h-20 text-[#E5D6C3] fill-[#E5D6C3] rotate-12" />
                </div>

                {/* Paw Print 2 */}
                <div className="absolute bottom-20 right-1/3 z-0 opacity-20 pointer-events-none">
                    <PawPrint className="w-20 h-7 text-[#E5D6C3] fill-[#E5D6C3] -rotate-12" />
                </div>

                {/* Paw Print 3 */}
                <div className="absolute top-1/2 right-10 z-0 opacity-25 pointer-events-none">
                    <PawPrint className="w-10 h-15 text-[#E5D6C3] fill-[#E5D6C3] rotate-45" />
                </div>


                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Brand */}
                    <div>
                        <img
                            src="/logo.png"
                            alt="PAWCARE Logo"
                            className="h-25 w-[80%] rounded-sm"
                        />
                        <div className="w-[80%] justify-around flex items-center gap-7 mt-5">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="text-white/70 hover:text-pawcare-cream transition-colors"
                            >
                                <FaFacebookSquare className="size-7" />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="text-white/70 hover:text-pawcare-cream transition-colors"
                            >
                                <FaInstagram className="size-7" />
                            </a>
                            <a
                                href="https://youtube.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube"
                                className="text-white/70 hover:text-pawcare-cream transition-colors"
                            >
                                <FaYoutube className="size-7" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-5">Quick Links</h3>
                        <ul className="space-y-3 text-white/70">
                            <li><a href="/" className="hover:text-pawcare-cream">Home</a></li>
                            <li><a href="/about" className="hover:text-pawcare-cream">About Us</a></li>
                            <li><a href="/services" className="hover:text-pawcare-cream">Services</a></li>
                            <li><a href="/contact" className="hover:text-pawcare-cream">Contact</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-bold mb-5">Our Services</h3>
                        <ul className="space-y-3 text-white/70">
                            <li>Pet Consultation</li>
                            <li>Health Checkups</li>
                            <li>Vaccination</li>
                            <li>Pet Grooming</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-bold mb-5">Contact Us</h3>
                        <ul className="space-y-3 text-white/70">
                            <li className="flex gap-2 items-center">
                                <MapPin className="size-5" />
                                <span>Your Clinic Address</span>
                            </li>
                            <li className="flex gap-2 items-center">
                                <Phone className="size-5" />
                                <span>+91 XXXXX XXXXX</span>
                            </li>
                            <li className="flex gap-2 items-center">
                                <Mail className="size-5" />
                                <span>info@pawcare.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Copyright */}
                <div className="border-t border-white/20 mt-12 pt-6 text-start">
                    <p className="text-white/60 text-sm">
                        © {new Date().getFullYear()} PAWCARE. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
