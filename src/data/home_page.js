// icons
import { Stethoscope, Syringe, Plus, Smile, icons } from "lucide-react";
import { CalendarCheck2, ArrowRight, BookOpen } from "lucide-react";

// image
//service
import Service from '../assets/image/Service.png'
import Service1 from '../assets/image/Service1.png'
import Service2 from '../assets/image/Service2.png'
import Service3 from '../assets/image/Service3.png'
//vet doctor
import Vet_Doctor from '../assets/image/Vet_Doctor.png'
import Vet_Doctor1 from '../assets/image/Vet_Doctor1.png'
import Vet_Doctor2 from '../assets/image/Vet_Doctor2.png'
//Adoption
import animal from '../assets/image/animal.png'
import animal1 from '../assets/image/animal1.png'
import animal2 from '../assets/image/animal2.png'


export const services = [
    {
      title: "General Checkups",
      subtitle: "Internal Medicine",
      desc: "Routine wellness exams, diagnostics, and care plans for your pet.",
      img: Service,
      Icon: Stethoscope,
      path: "/general_checkups",
    },
    {
      title: "Vaccinations",
      subtitle: "Preventive Care",
      desc: "Core and lifestyle vaccines to help protect from common diseases.",
      img: Service1,
      Icon: Syringe,
      path: "/dental_examsCard",
    },
    {
      title: "Surgery",
      subtitle: "Advanced Care",
      desc: "Safe procedures with modern monitoring and thoughtful recovery support.",
      img: Service2,
      Icon: Plus,
      path: "/vaccination_plan",
    },
    {
      title: "DentaCare",
      subtitle: "Oral Health",
      desc: "Cleanings and dental checks to keep teeth and gums healthy.",
      img: Service3,
      Icon: Smile,
      path: "/pet_surgery",
    },
  ];




  export  const vets = [
    {
      name: "Sarah Collins",
      suffix: "DVM",
      role: "Internal Medicine",
      blurb: "Personalized care plans focused on long-term health and comfort.",
      years: "8+",
      cta: "Book Visit",
      CtaIcon: CalendarCheck2,
      image: Vet_Doctor,
      alt: "Veterinarian smiling in clinic",
    },
    {
      name: "David Reynolds",
      suffix: "DVM",
      role: "Surgery, Surgeon",
      blurb: "Modern procedures with careful monitoring and recovery support.",
      years: "12+",
      cta: "Book Visit",
      CtaIcon: ArrowRight,
      image: Vet_Doctor1,
    },
    {
      name: "Jessica Moore",
      suffix: "DVM",
      role: "Dermatology",
      blurb: "Skin & coat solutions designed for relief and lasting results.",
      years: "5+",
      cta: "Book Visit",
      CtaIcon: BookOpen,
      image: Vet_Doctor2,
    },
  ];

  export const testimonials = [
    {
      name: "Emily Johnson",
      pet: "Max",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      quote:
        "The team at Paws & Care is incredible! They treated my dog Max with such love and care. I know he’s in the best hands possible.",
      stars: 5,
    },
    {
      name: "Daniel Lee",
      pet: "Milo",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      quote:
        "Friendly staff and super clean facility. Milo actually gets excited when we pull up!",
      stars: 5,
    },
    {
      name: "Sophia Kim",
      pet: "Luna",
      avatar:
        "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80",
      quote:
        "Amazing care and great communication. I felt totally confident leaving Luna with them.",
      stars: 4,
    },
  ];

  export const pets = [
    {
      name: "Buster",
      age: "2 years",
      desc: ["Friendly, playful and loyal.", "Loves fetching balls & belly rubs."],
      cta: "View Adoption",
      active: true,
      img:animal,
    },
    {
      name: "Luna",
      age: "1 year",
      desc: ["Sweet and curious.", "Enjoys sunny spots and gentle purring."],
      cta: "View Adoption",
      active: false,
      img: animal1,
    },
    {
      name: "Ollie",
      age: "4 months",
      desc: ["Energetic and smart.", "Loves to play and explore."],
      cta: "View Adoption",
      active: true,
      liked: true,
      img: animal2,
    },
  ];