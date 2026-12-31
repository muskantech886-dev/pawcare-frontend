
import { motion } from "framer-motion";
import {
    Check,
    CalendarDays,
    Clock,
    Home,
    PawPrint,
    UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

import useServices from "../../hooks/useServices";
import useVets from "../../hooks/useVets";

function BookingConfirmation({ formData }) {
    const { services } = useServices();
    const { vets } = useVets();

    const service = services.find(
        (item) => item.id === formData.service
    );

    const vet = vets.find(
        (item) => item.id === formData.vetId
    );

    const formattedDate = formData.date
        ? new Date(`${formData.date}T12:00:00`).toLocaleDateString(
            "en-US",
            {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
            }
        )
        : "Not selected";

    return (
        <section className="flex min-h-[75vh] items-center justify-center bg-pawcare-cream px-6 py-16">
            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-2xl rounded-[2rem] bg-pawcare-white p-8 text-center shadow-xl md:p-12"
            >
                {/* Success Icon */}
                <div className="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-pawcare-olive/10">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-pawcare-olive text-pawcare-white">
                        <Check size={34} strokeWidth={3} />
                    </div>

                    <PawPrint
                        size={23}
                        className="absolute -right-2 top-1 text-pawcare-brown"
                    />
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-pawcare-olive">
                    Request Received
                </p>

                <h1 className="mt-4 text-3xl font-bold text-pawcare-brown md:text-5xl">
                    Thank You!
                </h1>

                <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-pawcare-black/65 md:text-base">
                    Your appointment request has been successfully received.
                    Our team will review your preferred schedule and contact
                    you to confirm your appointment.
                </p>

                {/* Request Status */}
                <div className="mt-7 rounded-2xl border border-pawcare-olive/30 bg-pawcare-olive/10 p-4">
                    <p className="text-sm font-bold text-pawcare-brown">
                        Request Status: Pending Review
                    </p>
                    <p className="mt-1 text-xs leading-6 text-pawcare-black/65">
                        Your appointment is not confirmed yet. Our team will
                        contact you after reviewing your request.
                    </p>
                </div>

                {/* Appointment Information */}
                <div className="mt-9 rounded-2xl bg-pawcare-cream/60 p-6 text-left">
                    <p className="mb-5 text-sm font-bold text-pawcare-brown">
                        Your Appointment Request
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <PawPrint
                                size={19}
                                className="text-pawcare-olive"
                            />
                            <div>
                                <p className="text-xs text-pawcare-black/55">
                                    Pet Name
                                </p>
                                <p className="font-semibold text-pawcare-brown">
                                    {formData.petName}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Check
                                size={19}
                                className="text-pawcare-olive"
                            />
                            <div>
                                <p className="text-xs text-pawcare-black/55">
                                    Service
                                </p>
                                <p className="font-semibold text-pawcare-brown">
                                    {service?.title || "Not selected"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <UserRound
                                size={19}
                                className="text-pawcare-olive"
                            />
                            <div>
                                <p className="text-xs text-pawcare-black/55">
                                    Preferred Veterinarian
                                </p>
                                <p className="font-semibold text-pawcare-brown">
                                    {vet ? vet.name : "No preference"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <CalendarDays
                                size={19}
                                className="text-pawcare-olive"
                            />
                            <div>
                                <p className="text-xs text-pawcare-black/55">
                                    Preferred Date
                                </p>
                                <p className="font-semibold text-pawcare-brown">
                                    {formattedDate}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Clock
                                size={19}
                                className="text-pawcare-olive"
                            />
                            <div>
                                <p className="text-xs text-pawcare-black/55">
                                    Preferred Time
                                </p>
                                <p className="font-semibold text-pawcare-brown">
                                    {formData.time || "Not selected"}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <Link
                    to="/"
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-pawcare-brown px-8 py-4 font-semibold text-pawcare-white transition hover:bg-pawcare-olive"
                >
                    <Home size={18} />
                    Back to Homepage
                </Link>
            </motion.div>
        </section>
    );
}

export default BookingConfirmation;
