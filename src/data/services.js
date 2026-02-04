import {
  Stethoscope,
  Syringe,
  HeartPulse,
  Scissors,
  Bone
} from "lucide-react";

export  const services = [
    {
        title: "General Checkups",
        desc: "Routine wellness exams to help ensure your pet's health.",
        status: "Active",
        icon: Stethoscope,
        bg: "bg-emerald-50",
        iconColor: "text-emerald-500"
    },
    {
        title: "Vaccinations",
        desc: "Core and lifestyle vaccines to help protect from common diseases.",
        status: "Active",
        icon: Syringe,
        bg: "bg-sky-50",
        iconColor: "text-sky-500"
    },
    {
        title: "Surgery",
        desc: "Procedures performed when necessary, with safe monitoring.",
        status: "Active",
        icon: HeartPulse,
        bg: "bg-rose-50",
        iconColor: "text-rose-500"
    },
    {
        title: "Dental Care",
        desc: "Expert cleaning and care to prevent oral disease early.",
        status: "Active",
        icon: Bone,
        bg: "bg-teal-50",
        iconColor: "text-teal-500"
    },
    {
        title: "Grooming",
        desc: "Gentle grooming for cleanliness and confidence.",
        status: "Inactive",
        icon: Scissors,
        bg: "bg-pink-50",
        iconColor: "text-pink-500"
    }
    ];
