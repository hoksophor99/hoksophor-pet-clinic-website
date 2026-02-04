import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Calendar,
  Stethoscope,
  PawPrint,
  Heart,
  FileText,
  MessageSquare,
  Users,
  Settings,
  User,
} from "lucide-react";

export default function Sidebar() {
  const menu = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Appointments", icon: Calendar, path: "/appointments" },
    // { name: "Vets", icon: Stethoscope, path: "/vets" },
    { name: "Services", icon: PawPrint, path: "/services" },
    { name: "Adoption", icon: Heart, path: "/adoption" },
    { name: "Care Tips", icon: FileText, path: "/care-tips" },
    // { name: "Testimonials", icon: MessageSquare, path: "/testimonials" },
    { name: "Users", icon: Users, path: "/users" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <motion.aside
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="
        hidden md:flex
        w-64 min-h-screen
        bg-linear-to-b from-white to-emerald-50
        shadow-sm
        px-4 py-6
        flex-col
        justify-between
      "
    >
      {/* Menu */}
      <nav className="space-y-1">
        {menu.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `
                flex items-center gap-3
                px-4 py-2 rounded-lg
                text-sm font-medium
                transition
                ${
                  isActive
                    ? "bg-emerald-100 text-emerald-700"
                    : "text-gray-500 hover:bg-emerald-50 hover:text-emerald-600"
                }
              `
              }
            >
              <Icon size={18} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Admin */}
      <div className="pt-6  flex items-center gap-3 text-gray-500">
        <User size={18} />
        <span className="text-sm font-medium">Admin</span>
      </div>
    </motion.aside>
  );
}
