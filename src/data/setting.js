import {
  Building2,
  CalendarCheck,
  Users,
  BriefcaseMedical,
  PawPrint,
  Bell,
  CreditCard,
  BarChart3,
  ShieldCheck,
} from "lucide-react";


export const settings = [
    {
      title: "Clinic & Business",
      icon: Building2,
      items: ["Clinic Profile", "Working Hours", "Branch Management"],
    },
    {
      title: "Appointment & Scheduling",
      icon: CalendarCheck,
      items: ["Appointment Rules", "Booking Controls", "Approval Mode"],
    },
    {
      title: "Staff Management",
      icon: Users,
      items: ["Roles & Permissions", "Vet Profiles"],
    },
    {
      title: "Services & Pricing",
      icon: BriefcaseMedical,
      items: ["Service Management", "Packages & Discounts"],
    },
    {
      title: "Pet & Medical",
      icon: PawPrint,
      items: ["Pet Types & Breeds", "Vaccination Templates", "Medical Records"],
    },
    {
      title: "Notifications & Reminders",
      icon: Bell,
      items: ["Email & SMS Templates", "Automated Reminders"],
    },
    {
      title: "User & Client Settings",
      icon: Users,
      items: ["Client Registration", "Client Portal Controls", "Privacy Controls"],
    },
    {
      title: "Payments & Billing",
      icon: CreditCard,
      items: ["Payment Methods", "Invoice Settings", "Refund Rules"],
    },
    {
      title: "Reports & Analytics",
      icon: BarChart3,
      items: ["Appointment Reports", "Revenue Reports", "Export Data"],
    },
    {
      title: "System & Security",
      icon: ShieldCheck,
      items: ["Authentication", "Audit Logs", "Backup & Restore"],
    },
  ];