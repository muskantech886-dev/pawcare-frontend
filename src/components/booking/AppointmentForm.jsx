
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, PawPrint } from "lucide-react";

import useServices from "../../hooks/useServices";
import useVets from "../../hooks/useVets";

const AppointmentForm = ({ formData, onChange, onSubmit }) => {
    const {
        services,
        loading: servicesLoading,
        error: servicesError,
    } = useServices();

    const {
        vets,
        loading: vetsLoading,
        error: vetsError,
    } = useVets();

    const [slots, setSlots] = useState([]);
    const [slotsLoading, setSlotsLoading] = useState(false);
    const [slotsError, setSlotsError] = useState("");

    const inputClass =
        "w-full rounded-xl border border-pawcare-gray/70 bg-white px-4 py-3 text-pawcare-black outline-none transition focus:border-pawcare-olive focus:ring-2 focus:ring-pawcare-olive/20";

    const labelClass =
        "mb-2 block text-sm font-semibold text-pawcare-brown";

    // Fetch available slots whenever the date changes.
    useEffect(() => {
        if (!formData.date) {
            setSlots([]);
            setSlotsError("");
            return;
        }

        const controller = new AbortController();

        const fetchAvailability = async () => {
            setSlotsLoading(true);
            setSlotsError("");
            setSlots([]);

            try {
                const response = await fetch(
                    `/api/appointments/availability?date=${formData.date}`,
                    { signal: controller.signal }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.statusMessage ||
                        "Unable to load available appointment times."
                    );
                }

                setSlots(result.data.slots || []);
            } catch (error) {
                if (error.name !== "AbortError") {
                    setSlotsError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setSlotsLoading(false);
                }
            }
        };

        fetchAvailability();

        return () => controller.abort();
    }, [formData.date]);

    const handleDateChange = (event) => {
        onChange(event);

        // A previous time selection must not carry over to another date.
        onChange({
            target: {
                name: "time",
                value: "",
            },
        });
    };

    const handleTimeChange = (event) => {
        onChange(event);
    };

    return (
        <section
            id="appointment-form"
            className="relative scroll-mt-24 overflow-hidden bg-pawcare-white py-16 md:py-24"
        >
            {/* Decorative paw prints */}
            <PawPrint className="pointer-events-none absolute left-[3%] top-16 h-20 w-20 -rotate-12 fill-pawcare-brown text-pawcare-brown opacity-13" />
            <PawPrint className="pointer-events-none absolute left-[8%] top-95 h-10 w-10 -rotate-12 fill-pawcare-brown text-pawcare-brown opacity-13" />
            <PawPrint className="pointer-events-none absolute right-[4%] top-28 h-16 w-16 rotate-12 fill-pawcare-brown text-pawcare-brown opacity-13" />
            <PawPrint className="pointer-events-none absolute bottom-20 left-[5%] h-16 w-16 rotate-12 fill-pawcare-brown text-pawcare-brown opacity-13" />
            <PawPrint className="pointer-events-none absolute bottom-70 right-[3%] h-24 w-24 -rotate-12 fill-pawcare-brown text-pawcare-brown opacity-13" />

            <div className="relative z-10 mx-auto max-w-5xl px-6">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 text-center"
                >
                    <span className="mb-4 inline-block rounded-full bg-pawcare-olive/10 px-5 py-2 text-sm font-semibold text-pawcare-olive">
                        Book an Appointment
                    </span>

                    <h2 className="mb-4 text-3xl font-bold text-pawcare-brown md:text-5xl">
                        Appointment Request
                    </h2>

                    <p className="mx-auto max-w-2xl text-pawcare-black/60">
                        Let's Get Your Pet Scheduled. Share a few details with
                        us, and our team will help arrange the right care for
                        your furry friend.
                    </p>
                </motion.div>

                {/* Form */}
                <motion.form
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    onSubmit={onSubmit}
                    className="rounded-3xl border border-pawcare-gray/40 bg-white p-6 shadow-xl shadow-pawcare-brown/5 md:p-10"
                >
                    {/* Pet Parent Details */}
                    <div className="mb-10">
                        <h3 className="mb-6 text-xl font-bold text-pawcare-brown">
                            Pet Parent Details
                        </h3>

                        <div className="grid gap-6 md:grid-cols-2">
                            <div>
                                <label className={labelClass}>Your Name *</label>
                                <input
                                    type="text"
                                    name="ownerName"
                                    value={formData.ownerName}
                                    onChange={onChange}
                                    placeholder="Enter your full name"
                                    className={inputClass}
                                    autoComplete="name"
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Email Address *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={onChange}
                                    placeholder="Enter your email"
                                    className={inputClass}
                                    autoComplete="email"
                                    required
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className={labelClass}>Phone Number *</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={onChange}
                                    placeholder="Enter your phone number"
                                    className={inputClass}
                                    autoComplete="tel"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mb-10 h-px bg-pawcare-gray/40" />

                    {/* Pet Details */}
                    <div className="mb-10">
                        <h3 className="mb-6 text-xl font-bold text-pawcare-brown">
                            Pet Details
                        </h3>

                        <div className="grid gap-6 md:grid-cols-2">
                            <div>
                                <label className={labelClass}>Pet Name *</label>
                                <input
                                    type="text"
                                    name="petName"
                                    value={formData.petName}
                                    onChange={onChange}
                                    placeholder="Enter your pet's name"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Pet Type *</label>
                                <select
                                    name="petType"
                                    value={formData.petType}
                                    onChange={onChange}
                                    className={inputClass}
                                    required
                                >
                                    <option value="">Select pet type</option>
                                    <option value="Dog">Dog</option>
                                    <option value="Cat">Cat</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className={labelClass}>Breed</label>
                                <input
                                    type="text"
                                    name="breed"
                                    value={formData.breed}
                                    onChange={onChange}
                                    placeholder="Enter your pet's breed"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Pet Age (Years) *</label>
                                <input
                                    type="number"
                                    name="petAge"
                                    value={formData.petAge}
                                    onChange={onChange}
                                    placeholder="Enter pet's age"
                                    min="0"
                                    max="100"
                                    step="1"
                                    className={inputClass}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mb-10 h-px bg-pawcare-gray/40" />

                    {/* Appointment Details */}
                    <div className="mb-10">
                        <h3 className="mb-6 text-xl font-bold text-pawcare-brown">
                            Appointment Details
                        </h3>

                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="md:col-span-2">
                                <label className={labelClass}>Select Service *</label>

                                <select
                                    name="service"
                                    value={formData.service}
                                    onChange={onChange}
                                    className={inputClass}
                                    required
                                    disabled={servicesLoading || !!servicesError}
                                >
                                    <option value="">
                                        {servicesLoading
                                            ? "Loading services..."
                                            : servicesError
                                                ? "Unable to load services"
                                                : "Choose a service"}
                                    </option>

                                    {services.map((service) => (
                                        <option key={service.id} value={service.id}>
                                            {service.title}
                                        </option>
                                    ))}
                                </select>

                                {servicesError && (
                                    <p className="mt-2 text-sm text-red-600">
                                        Services could not be loaded. Please refresh the page and try again.
                                    </p>
                                )}

                                {!servicesLoading && !servicesError && services.length === 0 && (
                                    <p className="mt-2 text-sm text-pawcare-black/50">
                                        No services are currently available.
                                    </p>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label className={labelClass}>
                                    Preferred Veterinarian (Optional)
                                </label>

                                <select
                                    name="vetId"
                                    value={formData.vetId}
                                    onChange={onChange}
                                    className={inputClass}
                                    disabled={vetsLoading || !!vetsError}
                                >
                                    <option value="">
                                        {vetsLoading
                                            ? "Loading veterinarians..."
                                            : vetsError
                                                ? "Unable to load veterinarians"
                                                : "No preference"}
                                    </option>

                                    {vets.map((vet) => (
                                        <option key={vet.id} value={vet.id}>
                                            {vet.name} — {vet.designation}
                                        </option>
                                    ))}
                                </select>

                                {vetsError && (
                                    <p className="mt-2 text-sm text-red-600">
                                        Veterinarians could not be loaded.
                                    </p>
                                )}
                            </div>

                            {/* Date */}
                            <div>
                                <label className={labelClass}>Preferred Date *</label>

                                <div className="relative">
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleDateChange}
                                        min={new Date().toLocaleDateString("en-CA")}
                                        className={inputClass}
                                        required
                                    />

                                    <CalendarDays className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-pawcare-olive" />
                                </div>
                            </div>

                            {/* Time Slots */}
                            <div>
                                <label className={labelClass}>
                                    Preferred Time *
                                </label>

                                {!formData.date ? (
                                    <p className="rounded-xl border border-pawcare-gray/70 bg-gray-50 px-4 py-3 text-sm text-pawcare-black/50">
                                        Please select a date first.
                                    </p>
                                ) : slotsLoading ? (
                                    <p className="rounded-xl border border-pawcare-gray/70 px-4 py-3 text-sm text-pawcare-black/60">
                                        Loading available times...
                                    </p>
                                ) : slotsError ? (
                                    <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                                        {slotsError}
                                    </p>
                                ) : slots.length === 0 ? (
                                    <p className="rounded-xl border border-pawcare-gray/70 px-4 py-3 text-sm text-pawcare-black/60">
                                        No appointment times available for this date.
                                    </p>
                                ) : (
                                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                        {slots.map((slot) => {
                                            const selected =
                                                formData.time === slot.label;

                                            return (
                                                <button
                                                    key={slot.value}
                                                    type="button"
                                                    disabled={!slot.available}
                                                    onClick={() =>
                                                        handleTimeChange({
                                                            target: {
                                                                name: "time",
                                                                value: slot.label,
                                                            },
                                                        })
                                                    }
                                                    className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${selected
                                                        ? "border-pawcare-olive bg-pawcare-olive text-white"
                                                        : slot.available
                                                            ? "border-pawcare-gray/70 bg-white text-pawcare-brown hover:border-pawcare-olive hover:bg-pawcare-olive/10"
                                                            : "cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400 line-through"
                                                        }`}
                                                >
                                                    {slot.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}

                                {!slotsLoading && !slotsError && formData.date && (
                                    <p className="mt-2 text-xs text-pawcare-black/50">
                                        Unavailable times cannot be selected.
                                    </p>
                                )}

                                <input
                                    type="text"
                                    value={formData.time}
                                    readOnly
                                    required
                                    tabIndex={-1}
                                    aria-hidden="true"
                                    className="pointer-events-none absolute h-0 w-0 opacity-0"
                                />
                            </div>

                            {/* Notes */}
                            <div className="md:col-span-2">
                                <label className={labelClass}>
                                    Additional Notes (Optional)
                                </label>

                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={onChange}
                                    rows="4"
                                    placeholder="Tell us about your pet's needs or any special requirements..."
                                    className={`${inputClass} resize-none`}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="text-center">
                        <button
                            type="submit"
                            disabled={slotsLoading}
                            className="inline-flex w-full items-center justify-center rounded-full bg-pawcare-brown px-8 py-4 font-semibold text-white transition duration-300 hover:bg-pawcare-olive disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        >
                            Review Appointment Details
                        </button>

                        <p className="mt-4 text-sm text-pawcare-black/50">
                            Your appointment request will be reviewed by our team.
                        </p>
                    </div>
                </motion.form>
            </div>
        </section>
    );
};

export default AppointmentForm;
