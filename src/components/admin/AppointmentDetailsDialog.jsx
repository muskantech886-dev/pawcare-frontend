
import { useState } from "react";
import { X, CalendarDays, UserRound } from "lucide-react";

function AppointmentDetailsDialog({
    appointment,
    onClose,
    onStatusChange,
    statusUpdating,
}) {
    const [error, setError] = useState("");

    if (!appointment) return null;

    const details = [
        { label: "Owner Name", value: appointment.ownerName },
        { label: "Email", value: appointment.email },
        { label: "Phone", value: appointment.phone },
        { label: "Pet Name", value: appointment.petName },
        { label: "Pet Type", value: appointment.petType },
        { label: "Breed", value: appointment.breed },
        { label: "Pet Age", value: appointment.petAge },
    ];

    const bookingDetails = [
        { label: "Service", value: appointment.service?.title },
        { label: "Veterinarian", value: appointment.vet?.name },
        {
            label: "Preferred Date",
            value: appointment.preferredDate
                ? new Date(appointment.preferredDate).toLocaleDateString()
                : "",
        },
        { label: "Preferred Time", value: appointment.preferredTime },
    ];

    const statusOptions = {
        PENDING: ["APPROVED", "REJECTED", "CANCELLED"],
        APPROVED: ["COMPLETED", "CANCELLED"],
        REJECTED: [],
        CANCELLED: [],
        COMPLETED: [],
    };

    const handleChange = async (status) => {
        setError("");

        try {
            await onStatusChange(appointment.id, status);
        } catch (err) {
            setError(err.message || "Failed to update status.");
        }
    };

    const renderDetails = (items) =>
        items.map((item) => (
            <div key={item.label}>
                <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                <p className="text-sm font-medium text-pawcare-black">
                    {item.value || "Not provided"}
                </p>
            </div>
        ));

    const availableStatuses = statusOptions[appointment.status] || [];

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
                    <section>
                        <h3 className="flex items-center gap-2 font-semibold text-pawcare-brown mb-4">
                            <UserRound size={18} />
                            Customer & Pet Information
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {renderDetails(details)}
                        </div>
                    </section>

                    <section>
                        <h3 className="flex items-center gap-2 font-semibold text-pawcare-brown mb-4">
                            <CalendarDays size={18} />
                            Booking Information
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {renderDetails(bookingDetails)}
                        </div>
                    </section>

                    <section>
                        <h3 className="font-semibold text-pawcare-brown mb-2">
                            Additional Notes
                        </h3>
                        <p className="text-sm text-gray-600 bg-[#F7F7F2] rounded-xl p-4">
                            {appointment.notes || "No additional notes."}
                        </p>
                    </section>

                    <section>
                        <h3 className="font-semibold text-pawcare-brown mb-3">
                            Appointment Status
                        </h3>

                        <select
                            value={appointment.status}
                            disabled={statusUpdating || availableStatuses.length === 0}
                            onChange={(e) => handleChange(e.target.value)}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-pawcare-olive disabled:bg-gray-100 disabled:cursor-not-allowed"
                        >
                            <option value={appointment.status}>
                                {appointment.status}
                            </option>

                            {availableStatuses.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>

                        {statusUpdating && (
                            <p className="text-sm text-gray-500 mt-2">
                                Updating appointment...
                            </p>
                        )}

                        {error && (
                            <p className="text-sm text-red-600 mt-2">{error}</p>
                        )}

                        {availableStatuses.length === 0 && (
                            <p className="text-xs text-gray-500 mt-2">
                                This appointment's status cannot be changed.
                            </p>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}

export default AppointmentDetailsDialog;
