
import { motion } from "framer-motion";
import { CalendarDays, PawPrint } from "lucide-react";
import servicesData from "../../data/servicesData";

function AppointmentForm({ formData, onChange, onSubmit }) {
    const services = Object.entries(servicesData);

    const inputClass =
        "w-full rounded-xl border border-pawcare-gray/70 bg-pawcare-white px-4 py-3.5 text-sm text-pawcare-black outline-none transition focus:border-pawcare-olive focus:ring-2 focus:ring-pawcare-olive/15";

    const labelClass =
        "mb-2 block text-sm font-semibold text-pawcare-brown";

    return (
        <section
            id="appointment-form"
            className="scroll-mt-24 bg-pawcare-white py-16 md:py-24"
        >
            <div className="mx-auto max-w-5xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 text-center"
                >
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-pawcare-olive">
                        Appointment Request
                    </p>

                    <h2 className="text-3xl font-bold text-pawcare-brown md:text-5xl">
                        Let's Get Your Pet
                        <span className="text-pawcare-olive"> Scheduled.</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-pawcare-black/65 md:text-base">
                        Share a few details about yourself and your companion.
                        We'll use this information to arrange your appointment.
                    </p>
                </motion.div>

                <motion.form
                    onSubmit={onSubmit}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="rounded-3xl border border-pawcare-gray/50 bg-pawcare-cream/40 p-6 shadow-sm md:p-10"
                >
                    {/* Pet Parent Details */}
                    <div className="mb-10">
                        <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-pawcare-brown">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-pawcare-olive/10 text-pawcare-olive">
                                <CalendarDays size={20} />
                            </span>
                            Pet Parent Details
                        </h3>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label className={labelClass}>Full Name *</label>
                                <input
                                    required
                                    type="text"
                                    name="ownerName"
                                    value={formData.ownerName}
                                    onChange={onChange}
                                    placeholder="Enter your full name"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Email Address *</label>
                                <input
                                    required
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={onChange}
                                    placeholder="you@example.com"
                                    className={inputClass}
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className={labelClass}>Phone Number *</label>
                                <input
                                    required
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={onChange}
                                    placeholder="Enter your phone number"
                                    className={inputClass}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Pet Details */}
                    <div className="mb-10 border-t border-pawcare-gray/50 pt-9">
                        <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-pawcare-brown">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-pawcare-olive/10 text-pawcare-olive">
                                <PawPrint size={20} />
                            </span>
                            Your Pet's Details
                        </h3>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label className={labelClass}>Pet Name *</label>
                                <input
                                    required
                                    type="text"
                                    name="petName"
                                    value={formData.petName}
                                    onChange={onChange}
                                    placeholder="Enter your pet's name"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Pet Type *</label>
                                <select
                                    required
                                    name="petType"
                                    value={formData.petType}
                                    onChange={onChange}
                                    className={inputClass}
                                >
                                    <option value="">Select pet type</option>
                                    <option value="Dog">Dog</option>
                                    <option value="Cat">Cat</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="md:col-span-2">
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
                        </div>
                    </div>

                    {/* Appointment Details */}
                    <div className="border-t border-pawcare-gray/50 pt-9">
                        <h3 className="mb-6 text-xl font-bold text-pawcare-brown">
                            Appointment Details
                        </h3>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div className="md:col-span-2">
                                <label className={labelClass}>Select Service *</label>
                                <select
                                    required
                                    name="service"
                                    value={formData.service}
                                    onChange={onChange}
                                    className={inputClass}
                                >
                                    <option value="">Choose a service</option>
                                    {services.map(([slug, service]) => (
                                        <option key={slug} value={slug}>
                                            {service.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className={labelClass}>Preferred Date *</label>
                                <input
                                    required
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={onChange}
                                    min={new Date().toLocaleDateString("en-CA")}
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Preferred Time *</label>
                                <select
                                    required
                                    name="time"
                                    value={formData.time}
                                    onChange={onChange}
                                    className={inputClass}
                                >
                                    <option value="">Select preferred time</option>
                                    <option value="Morning">Morning</option>
                                    <option value="Afternoon">Afternoon</option>
                                    <option value="Evening">Evening</option>
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className={labelClass}>
                                    Additional Notes (Optional)
                                </label>
                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={onChange}
                                    rows={4}
                                    placeholder="Tell us about your pet's needs or any special requests..."
                                    className={`${inputClass} resize-none`}
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="mt-9 w-full rounded-full bg-pawcare-brown px-7 py-4 font-semibold text-pawcare-white transition-all duration-300 hover:bg-pawcare-olive"
                    >
                        Review Appointment Details
                    </button>

                    <p className="mt-4 text-center text-xs text-pawcare-black/55">
                        Your appointment request will be reviewed by our team.
                    </p>
                </motion.form>
            </div>
        </section>
    );
}

export default AppointmentForm;
