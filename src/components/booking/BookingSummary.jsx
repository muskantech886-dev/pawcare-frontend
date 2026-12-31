
import { motion } from "framer-motion";
import {
    ArrowLeft,
    CalendarDays,
    CheckCircle2,
    Clock,
    PawPrint,
    UserRound,
} from "lucide-react";

import useServices from "../../hooks/useServices";
import useVets from "../../hooks/useVets";

function BookingSummary({
    formData,
    onBack,
    onConfirm,
    isSubmitting,
    submitError,
}) {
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

    const detailClass = "rounded-2xl bg-pawcare-cream/60 p-5";

    return (
        <section className="bg-pawcare-white px-6 py-16 md:py-24">
            <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mx-auto max-w-3xl"
            >
                <div className="mb-10 text-center">
                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-pawcare-olive/10 text-pawcare-olive">
                        <CheckCircle2 size={28} />
                    </div>

                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-pawcare-olive">
                        Almost There
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-pawcare-brown md:text-4xl">
                        Review Your Appointment
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-pawcare-black/65">
                        Please check your information before confirming your
                        appointment request.
                    </p>
                </div>

                <div className="space-y-6 rounded-3xl border border-pawcare-gray/50 p-6 md:p-9">
                    {/* Pet Parent Details */}
                    <div>
                        <h3 className="mb-4 flex items-center gap-2 font-bold text-pawcare-brown">
                            <UserRound
                                size={19}
                                className="text-pawcare-olive"
                            />
                            Pet Parent Details
                        </h3>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className={detailClass}>
                                <p className="text-xs text-pawcare-black/55">
                                    Full Name
                                </p>
                                <p className="mt-1 font-semibold text-pawcare-brown">
                                    {formData.ownerName}
                                </p>
                            </div>

                            <div className={detailClass}>
                                <p className="text-xs text-pawcare-black/55">
                                    Email
                                </p>
                                <p className="mt-1 break-all font-semibold text-pawcare-brown">
                                    {formData.email}
                                </p>
                            </div>

                            <div className={detailClass}>
                                <p className="text-xs text-pawcare-black/55">
                                    Phone
                                </p>
                                <p className="mt-1 font-semibold text-pawcare-brown">
                                    {formData.phone}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-pawcare-gray/50" />

                    {/* Pet Details */}
                    <div>
                        <h3 className="mb-4 flex items-center gap-2 font-bold text-pawcare-brown">
                            <PawPrint
                                size={19}
                                className="text-pawcare-olive"
                            />
                            Pet Details
                        </h3>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className={detailClass}>
                                <p className="text-xs text-pawcare-black/55">
                                    Pet Name
                                </p>
                                <p className="mt-1 font-semibold text-pawcare-brown">
                                    {formData.petName}
                                </p>
                            </div>

                            <div className={detailClass}>
                                <p className="text-xs text-pawcare-black/55">
                                    Pet Type
                                </p>
                                <p className="mt-1 font-semibold text-pawcare-brown">
                                    {formData.petType}
                                </p>
                            </div>

                            <div className={detailClass}>
                                <p className="text-xs text-pawcare-black/55">
                                    Breed
                                </p>
                                <p className="mt-1 font-semibold text-pawcare-brown">
                                    {formData.breed || "Not specified"}
                                </p>
                            </div>

                            <div className={detailClass}>
                                <p className="text-xs text-pawcare-black/55">
                                    Pet Age
                                </p>
                                <p className="mt-1 font-semibold text-pawcare-brown">
                                    {formData.petAge
                                        ? `${formData.petAge} years`
                                        : "Not specified"}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-pawcare-gray/50" />

                    {/* Appointment Details */}
                    <div>
                        <h3 className="mb-4 flex items-center gap-2 font-bold text-pawcare-brown">
                            <CalendarDays
                                size={19}
                                className="text-pawcare-olive"
                            />
                            Appointment Details
                        </h3>

                        <div className="space-y-3">
                            <div className={detailClass}>
                                <p className="text-xs text-pawcare-black/55">
                                    Selected Service
                                </p>
                                <p className="mt-1 font-semibold text-pawcare-brown">
                                    {service?.title || "Not selected"}
                                </p>
                            </div>

                            <div className={detailClass}>
                                <p className="text-xs text-pawcare-black/55">
                                    Preferred Veterinarian
                                </p>
                                <p className="mt-1 font-semibold text-pawcare-brown">
                                    {vet
                                        ? `${vet.name} — ${vet.designation}`
                                        : "No preference"}
                                </p>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                                <div className={detailClass}>
                                    <p className="flex items-center gap-2 text-xs text-pawcare-black/55">
                                        <CalendarDays size={14} />
                                        Preferred Date
                                    </p>
                                    <p className="mt-2 font-semibold text-pawcare-brown">
                                        {formattedDate}
                                    </p>
                                </div>

                                <div className={detailClass}>
                                    <p className="flex items-center gap-2 text-xs text-pawcare-black/55">
                                        <Clock size={14} />
                                        Preferred Time
                                    </p>
                                    <p className="mt-2 font-semibold text-pawcare-brown">
                                        {formData.time || "Not selected"}
                                    </p>
                                </div>
                            </div>

                            {formData.notes && (
                                <div className={detailClass}>
                                    <p className="text-xs text-pawcare-black/55">
                                        Additional Notes
                                    </p>
                                    <p className="mt-2 text-sm leading-7 text-pawcare-brown">
                                        {formData.notes}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Submission Error */}
                    {submitError && (
                        <div
                            role="alert"
                            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                        >
                            {submitError}
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-col-reverse gap-3 border-t border-pawcare-gray/50 pt-7 sm:flex-row">
                        <button
                            type="button"
                            onClick={onBack}
                            disabled={isSubmitting}
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-pawcare-brown/20 px-6 py-4 font-semibold text-pawcare-brown transition hover:bg-pawcare-cream disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <ArrowLeft size={18} />
                            Edit Details
                        </button>

                        <button
                            type="button"
                            onClick={onConfirm}
                            disabled={isSubmitting}
                            className="flex-1 rounded-full bg-pawcare-brown px-6 py-4 font-semibold text-pawcare-white transition hover:bg-pawcare-olive disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting
                                ? "Submitting Request..."
                                : "Confirm Appointment"}
                        </button>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

export default BookingSummary;
