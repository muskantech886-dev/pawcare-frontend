
import { useState } from "react";

import BookingHero from "../components/booking/BookingHero";
import AppointmentForm from "../components/booking/AppointmentForm";
import BookingSummary from "../components/booking/BookingSummary";
import BookingConfirmation from "../components/booking/BookingConfirmation";

function BookAppointment() {
    const [step, setStep] = useState("form");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");

    const [formData, setFormData] = useState({
        ownerName: "",
        email: "",
        phone: "",
        petName: "",
        petType: "",
        breed: "",
        petAge: "",
        service: "",
        vetId: "",
        date: "",
        time: "",
        notes: "",
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmitError("");
        setStep("summary");
    };

    const handleBack = () => {
        setSubmitError("");
        setStep("form");
    };

    const handleConfirm = async () => {
        if (isSubmitting) return;

        setIsSubmitting(true);
        setSubmitError("");

        try {
            const response = await fetch("/api/appointments", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.statusMessage ||
                    result.message ||
                    "Unable to submit your appointment request."
                );
            }

            setStep("success");
        } catch (error) {
            console.error("Appointment submission error:", error);

            setSubmitError(
                error.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main>
            {step === "form" && (
                <>
                    <BookingHero />

                    <AppointmentForm
                        formData={formData}
                        onChange={handleChange}
                        onSubmit={handleSubmit}
                    />
                </>
            )}

            {step === "summary" && (
                <BookingSummary
                    formData={formData}
                    onBack={handleBack}
                    onConfirm={handleConfirm}
                    isSubmitting={isSubmitting}
                    submitError={submitError}
                />
            )}

            {step === "success" && (
                <BookingConfirmation formData={formData} />
            )}
        </main>
    );
}

export default BookAppointment;
