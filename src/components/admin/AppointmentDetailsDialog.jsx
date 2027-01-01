
import { X, CalendarDays, UserRound, PawPrint, Phone, Mail } from "lucide-react";

function AppointmentDetailsDialog({ appointment, onClose, onStatusChange }) {
    if (!appointment) return null;

    const details = [
        { label: "Owner Name", value: appointment.ownerName },
        { label: "Email", value: appointment.email },
        { label: "Phone", value: appointment.phone },
        { label: "Pet Name", value: appointment.petName },
        { label: "Pet Type", value: appointment.petType },
        { label: "Breed", value: appointment.breed },
        { label: "Pet Age", value: appointment.petAge },
        { label: "Service", value: appointment.service },
        { label: "Veterinarian", value: appointment.vetName },
        { label: "Preferred Date", value: appointment.date },
        { label: "Preferred Time", value: appointment.time },
    ];

    return (
        <div
            className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="appointment-dialog-title"
                className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-5 flex items-center justify-between">
                    <div>
                        <h2
                            id="appointment-dialog-title"
                            className="text-xl font-bold text-pawcare-black"
                        >
                            Appointment Details
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Booking ID: {appointment.id}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close dialog"
                        className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
                    >
                        <X size={21} />
                    </button>
                </div>

                <div className="p-6 space-y-7">
                    {/* Customer and pet sections */}
                    <section>
                        <h3 className="flex items-center gap-2 font-semibold text-pawcare-brown mb-4">
                            <UserRound size={18} />
                            Customer & Pet Information
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {details.slice(0, 7).map((item) => (
                                <div key={item.label}>
                                    <p className="text-xs text-gray-500 mb-1">
                                        {item.label}
                                    </p>
                                    <p className="text-sm font-medium text-pawcare-black">
                                        {item.value || "Not provided"}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Booking information */}
                    <section>
                        <h3 className="flex items-center gap-2 font-semibold text-pawcare-brown mb-4">
                            <CalendarDays size={18} />
                            Booking Information
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {details.slice(7).map((item) => (
                                <div key={item.label}>
                                    <p className="text-xs text-gray-500 mb-1">
                                        {item.label}
                                    </p>
                                    <p className="text-sm font-medium text-pawcare-black">
                                        {item.value || "Not provided"}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Additional notes */}
                    <section>
                        <h3 className="font-semibold text-pawcare-brown mb-2">
                            Additional Notes
                        </h3>

                        <p className="text-sm text-gray-600 bg-[#F7F7F2] rounded-xl p-4">
                            {appointment.notes || "No additional notes."}
                        </p>
                    </section>

                    {/* Status */}
                    <section>
                        <h3 className="font-semibold text-pawcare-brown mb-3">
                            Appointment Status
                        </h3>

                        <select
                            value={appointment.status}
                            onChange={(e) =>
                                onStatusChange?.(appointment.id, e.target.value)
                            }
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pawcare-olive"
                        >
                            <option value="PENDING">Pending</option>
                            <option value="APPROVED">Confirmed</option>
                            <option value="COMPLETED">Completed</option>
                            <option value="CANCELLED">Cancelled</option>
                            <option value="REJECTED">Rejected</option>
                        </select>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default AppointmentDetailsDialog;
