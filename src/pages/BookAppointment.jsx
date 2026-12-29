
import { useState } from "react";

import BookingHero from "../components/booking/BookingHero";
import AppointmentForm from "../components/booking/AppointmentForm";
import BookingSummary from "../components/booking/BookingSummary";
import BookingConfirmation from "../components/booking/BookingConfirmation";

function BookAppointment() {
    const [step, setStep] = useState("form");

    const [formData, setFormData] = useState({
        ownerName: "",
        email: "",
        phone: "",
        petName: "",
        petType: "",
        breed: "",
        service: "",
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
        setStep("summary");
    };

    const handleBack = () => {
        setStep("form");
    };

    const handleConfirm = () => {
        setStep("success");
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
                />
            )}

            {step === "success" && (
                <BookingConfirmation formData={formData} />
            )}
        </main>
    );
}

export default BookAppointment;
