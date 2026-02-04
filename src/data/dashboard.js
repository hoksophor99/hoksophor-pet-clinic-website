import Pet from '../assets/image/Pet.png'
import Pet1 from '../assets/image/Pet1.png'
import Pet2 from '../assets/image/Pet2.png'
import Pet3 from '../assets/image/Pet3.png'
import Pet4 from '../assets/image/Pet4.png'
import {
  Calendar,
  Clock,
  Heart,
  DollarSign,
} from "lucide-react";








export const barData = [
    { name: "Today's Appointments", value: 12 * 100 },
    { name: "Pending Bookings", value: 5 * 100 },
    { name: "New Adoptions", value: 3 * 100 },
    { name: "Revenue", value: 5742 },
  ];

  export const pieData = [
  { name: "Today's Appointments", value: 80 },
  { name: "Pending Bookings", value: 12 },
  { name: "New Adoptions", value: 5 },
  { name: "Revenue", value: 3 },
  ];
  export const adoptions=[
          {
      name: "Sarah Collins",
      pet: "Max",
      breed: "Pomeranian",
      avatar: "https://i.pravatar.cc/40?img=12",
      petImage: Pet,
      status: "Confirmed",
    },
    {
      name: "David Reynolds",
      pet: "Luna",
      breed: "Persian Cat",
      avatar: "https://i.pravatar.cc/40?img=14",
      petImage: Pet1,
      status: "Confirmed",
    },
    {
      name: "Jessica Moore",
      pet: "Buddy",
      breed: "Beagle",
      avatar: "https://i.pravatar.cc/40?img=16",
      petImage: Pet2,
      status: "Pending",
    },
    ];

    export const bookings = [
    {
      name: "Sarah Collins",
      pet: "Max",
      breed: "Pomeranian",
      avatar: "https://i.pravatar.cc/40?img=12",
      petImage: Pet3,
      service: "General Checkup",
      time: "10:00 AM",
      status: "Confirmed",
    },
    {
      name: "David Reynolds",
      pet: "Luna",
      breed: "Persian Cat",
      avatar: "https://i.pravatar.cc/40?img=14",
      petImage: Pet4,
      service: "Vaccination",
      time: "11:15 AM",
      status: "Confirmed",
    },
    {
      name: "Jessica Moore",
      pet: "Buddy",
      breed: "Beagle",
      avatar: "https://i.pravatar.cc/40?img=16",
      petImage: Pet4,
      service: "Dental Cleaning",
      time: "1:30 PM",
      status: "Pending",
    },
  ];

  export  const stats = [
    {
      title: "Today's Appointments",
      value: "12",
      subtitle: "2 upcoming soon",
      icon: Calendar,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      title: "Pending Bookings",
      value: "5",
      subtitle: "3 require confirmation",
      icon: Clock,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "New Adoptions",
      value: "3",
      subtitle: "+1 today",
      icon: Heart,
      color: "bg-pink-100 text-pink-600",
    },
    {
      title: "Revenue",
      value: "$5,742",
      subtitle: "$1,280 this week",
      icon: DollarSign,
      color: "bg-emerald-100 text-emerald-600",
    },
  ];