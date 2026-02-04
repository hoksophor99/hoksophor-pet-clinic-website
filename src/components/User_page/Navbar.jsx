import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, PawPrint } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
    const navClass = ({ isActive }) =>
    `hover:text-[#589D92] ${isActive ? "text-[#589D92]" : "text-gray-700"}`;
  return (
    <nav className="w-full bg-white shadow-sm z-50">
      <div className="mx-auto px-4 sm:px-20 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 text-[#589D92] font-bold text-xl">
          <PawPrint />
          Paws & Care
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>

          <NavLink to="/services" className={navClass}>
            Services
          </NavLink>

          {/* Dropdown */}
          <div
            className="relative z-50"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            {/* Optional: keep button hover only (parent active handled below if you want) */}
            <button className="flex items-center gap-1 hover:text-[#589D92] text-gray-700">
              Our Vets <ChevronDown size={16} />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-8 left-0 z-50 bg-white shadow-lg rounded-xl w-44 overflow-hidden"
                >
                  <NavLink
                    to="/adoption"
                    className={({ isActive }) =>
                      `block px-4 py-2 hover:bg-green-50 ${
                        isActive ? "text-[#589D92]" : "text-gray-700"
                      }`
                    }
                  >
                    Adoption
                  </NavLink>

                  <NavLink
                    to="/care_tips"
                    className={({ isActive }) =>
                      `block px-4 py-2 hover:bg-green-50 ${
                        isActive ? "text-[#589D92]" : "text-gray-700"
                      }`
                    }
                  >
                    Care Tips
                  </NavLink>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <NavLink
              to="/book"
              className="bg-[#589D92] text-white px-5 py-2 rounded-full shadow"
            >
              Book
            </NavLink>
          </motion.div>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
          <Menu />
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* Drawer */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 25 }}
              className="fixed right-0 top-0 h-full w-72 bg-white z-50 p-6"
            >
              <button onClick={() => setMobileMenuOpen(false)} className="mb-6">
                <X />
              </button>

              <nav className="flex flex-col gap-4 text-lg font-semibold">
                <NavLink
                  to="/"
                  end
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `${isActive ? "text-[#589D92]" : "text-gray-700"}`
                  }
                >
                  Home
                </NavLink>

                <NavLink
                  to="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `${isActive ? "text-[#589D92]" : "text-gray-700"}`
                  }
                >
                  Services
                </NavLink>

                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center justify-between text-gray-700"
                >
                  Our Vets <ChevronDown size={16} />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="pl-4 flex flex-col gap-2"
                    >
                      <NavLink
                        to="/adoption"
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `${isActive ? "text-[#589D92]" : "text-gray-700"}`
                        }
                      >
                        Adoption
                      </NavLink>

                      <NavLink
                        to="/care_tips"
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `${isActive ? "text-[#589D92]" : "text-gray-700"}`
                        }
                      >
                        Care Tips
                      </NavLink>
                    </motion.div>
                  )}
                </AnimatePresence>

                <NavLink
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `${isActive ? "text-[#589D92]" : "text-gray-700"}`
                  }
                >
                  Contact
                </NavLink>

                <NavLink
                  to="/book"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-4 bg-[#589D92] text-white text-center py-2 rounded-full"
                >
                  Book Appointment
                </NavLink>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}