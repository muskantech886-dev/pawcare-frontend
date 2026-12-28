
import { useState } from "react";
import { motion } from "framer-motion";
import { Stethoscope, ArrowUpRight, X } from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";

// Replace image paths and biographies with the client's approved content.
const doctors = [
    {
        id: 1,
        name: "Dr. Vinod Sharma",
        designation: "Director & Head Veterinarian",
        image: "/vets/doctor-1.jpg",
        biography: "",
        experience: "",
    },
    {
        id: 2,
        name: "Dr. Prabhakaran Palanichamy",
        designation: "Senior Veterinarian",
        image: "/vets/doctor-2.jpg",
        biography: "",
        experience: "",
    },
    {
        id: 3,
        name: "Dr. Jharna Koul",
        designation: "Senior Veterinarian",
        image: "/vets/doctor-3.jpg",
        biography: "",
        experience: "",
    },
    {
        id: 4,
        name: "Dr. Shivam Awasthi",
        designation: "Veterinary Associate",
        image: "/vets/doctor-4.jpg",
        biography: "",
        experience: "",
    },
];

function VetsSection() {
    const [selectedDoctor, setSelectedDoctor] = useState(null);

    return (
        <section
            id="our-vets"
            className="bg-pawcare-white py-20 md:py-28"
        >
            <div className="mx-auto max-w-7xl px-6">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-14 max-w-2xl text-center"
                >
                    <p className="mb-4 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-pawcare-olive">
                        <span className="h-px w-8 bg-pawcare-olive" />
                        Our Experts
                        <span className="h-px w-8 bg-pawcare-olive" />
                    </p>

                    <h2 className="text-3xl font-bold leading-tight text-pawcare-brown md:text-5xl">
                        Meet the Minds Behind
                        <span className="block font-serif italic font-medium text-pawcare-olive">
                            Every Healthy Pet.
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-pawcare-black/60 md:text-base">
                        Get to know the people who make your pet's care
                        personal. Our team is here to support every
                        little paw with attention and compassion.
                    </p>
                </motion.div>

                {/* Doctor Cards */}
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
                    {doctors.map((doctor, index) => (
                        <motion.article
                            key={doctor.id}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                                duration: 0.55,
                                delay: index * 0.1,
                            }}
                            className="group relative isolate h-[390px] overflow-hidden rounded-[1.6rem] border-[5px] border-pawcare-white bg-pawcare-cream shadow-[0_8px_30px_rgba(23,23,23,0.10)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(23,23,23,0.16)] sm:h-[410px]"
                        >
                            {/* Doctor Image */}
                            <img
                                src={doctor.image}
                                alt={doctor.name}
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Image Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-pawcare-black via-pawcare-black/25 to-transparent opacity-95" />

                            {/* Doctor Information */}
                            <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                                <div className="mb-4">
                                    <h3 className="text-lg font-bold leading-snug text-pawcare-white">
                                        {doctor.name}
                                    </h3>

                                    <p className="mt-1 text-xs font-medium text-pawcare-white/75">
                                        {doctor.designation}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSelectedDoctor(doctor)}
                                    className="group/button flex w-full items-center justify-center gap-2 rounded-full bg-pawcare-olive px-4 py-3 text-sm font-semibold text-pawcare-white transition-all duration-300 hover:bg-pawcare-brown"
                                >
                                    <Stethoscope size={16} />
                                    About the Doctor
                                    <ArrowUpRight
                                        size={15}
                                        className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                                    />
                                </button>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>

            {/* Doctor Profile Dialog */}
            <Dialog
                open={!!selectedDoctor}
                onOpenChange={(open) => {
                    if (!open) setSelectedDoctor(null);
                }}
            >
                <DialogContent className="max-h-[85vh] w-[calc(100%-2rem)] max-w-xl! overflow-y-auto rounded-3xl border-pawcare-gray/50 bg-pawcare-white p-0">

                    {selectedDoctor && (
                        <div className="p-6 sm:p-8">

                            {/* Profile Header */}
                            <DialogHeader className="mb-7 pr-5 text-left">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-pawcare-olive text-lg font-bold text-pawcare-white">
                                        {selectedDoctor.name
                                            .split(" ")
                                            .filter((part) => part.startsWith("Dr.") === false)
                                            .map((part) => part[0])
                                            .slice(0, 2)
                                            .join("")}
                                    </div>

                                    <div className="min-w-0">
                                        <DialogTitle className="text-xl font-bold text-pawcare-black sm:text-2xl">
                                            {selectedDoctor.name}
                                        </DialogTitle>

                                        <p className="mt-1 text-sm font-semibold text-pawcare-olive">
                                            {selectedDoctor.designation}
                                        </p>
                                    </div>
                                </div>

                                <DialogDescription className="sr-only">
                                    Professional profile and biography of {selectedDoctor.name}.
                                </DialogDescription>
                            </DialogHeader>


                            {/* Biography */}
                            <div className="space-y-5">
                                <div>
                                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-pawcare-olive">
                                        About the Doctor
                                    </p>

                                    {selectedDoctor.biography ? (
                                        <p className="whitespace-pre-line text-sm leading-7 text-pawcare-black/70 sm:text-base">
                                            {selectedDoctor.biography}
                                        </p>
                                    ) : (
                                        <p className="text-sm leading-7 text-pawcare-black/50">
                                            The professional biography for this doctor
                                            will be added once the approved profile
                                            information is available. Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, inventore explicabo, nostrum maxime officia alias excepturi deserunt, possimus vitae assumenda aspernatur? Nulla sunt doloremque voluptates. Maiores culpa vitae iure quae? <br /> <br />
                                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quae impedit provident vitae dolorem nostrum eveniet illo culpa sapiente molestias repellat eos at eligendi maiores neque, repellendus quisquam officiis dolor. Laudantium sed eum voluptates, vero commodi repellendus, eaque, odit soluta deleniti similique esse pariatur enim vel minima voluptas reprehenderit suscipit! Soluta?
                                        </p>
                                    )}
                                </div>

                                {selectedDoctor.experience && (
                                    <div className="rounded-2xl bg-pawcare-cream p-5">
                                        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-pawcare-olive">
                                            Experience
                                        </p>
                                        <p className="font-semibold text-pawcare-brown">
                                            {selectedDoctor.experience}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </section>
    );
}

export default VetsSection;
