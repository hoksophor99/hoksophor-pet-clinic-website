import { useState, useRef, useEffect } from "react";
import { Menu, Search, Bell, ChevronDown, X,PawPrint } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Pro from '../../assets/image/pro.png'



export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate=useNavigate();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const menuRef = useRef(null);
   // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

const menuItems = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Appointments", path: "/appointments" },
  // { label: "Vets", path: "/vets" },
  { label: "Services", path: "/services" },
  { label: "Adoption", path: "/adoption" },
  { label: "Care Tips", path: "/care-tips" },
  // { label: "Testimonials", path: "/testimonials" },
  { label: "Users", path: "/users" },
  { label: "Settings", path: "/settings" },
];


  return (
    <nav className="w-full bg-white shadow-sm px-4 py-3 flex items-center justify-between relative">
      {/* Left */}
      <div className="flex items-center gap-2 text-[#589D92] font-bold">
        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
          <PawPrint />
        </div>
        <span className="hidden sm:block">Paws & Care</span>
      </div>

      {/* Center */}
      <div className="flex-1 flex justify-center px-4">
        <div className="w-full max-w-lg">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search..."
              className="
                w-full
                pl-12 pr-4 py-3
                rounded-full
                bg-gray-50
                text-sm
                placeholder-gray-400
                shadow-sm
                border border-gray-200
                focus:outline-none
                focus:ring-2 focus:ring-emerald-400
                focus:bg-white
                transition
              "
            />
          </div>
        </div>
      </div>


      {/* Right */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-4 h-4 text-xs bg-red-500 text-white rounded-full flex items-center justify-center">
            3
          </span>
        </div>
        <div className="flex items-center gap-2">
        <div   ref={menuRef}>
          {/* Avatar */}
          <img
            src={Pro}
            alt="avatar"
            className="w-8 h-8 rounded-full cursor-pointer"
            onClick={() => setProfileMenuOpen((prev) => !prev)}
          />

          {/* Dropdown */}
          {profileMenuOpen && (
            <div className="absolute right-0 top-full w-40 rounded-lg bg-white shadow-lg border border-gray-200 z-50">
              <ul className="py-1 text-sm">
                <li
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    // navigate("/profile")
                  }}
                >
                  👤 Profile
                </li>
                <li
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-500"
                  onClick={() => navigate("/login")}
                >
                  ⏻ Logout
                </li>
              </ul>
            </div>
          )}
        </div>
          <span className="hidden md:flex items-center gap-1 text-sm">
            Alex Johnson <ChevronDown size={14} />
          </span>
                    {/* Mobile menu button */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden p-2 rounded-lg border hover:bg-gray-50"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU DRAWER ================= */}
      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black z-40 md:hidden"
            />

            {/* Drawer */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 25 }}
              className="fixed right-0 top-0 h-full w-72 bg-white z-50 p-6 md:hidden"
            >
              <button
                onClick={() => setOpen(false)}
                className="mb-6 flex items-center gap-2 text-gray-600"
              >
                <X size={20} />
                Close
              </button>

              <nav className="flex flex-col gap-4 text-lg font-semibold">
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => {
                      navigate(item.path);
                      setOpen(false);
                    }}
                    className="text-left text-gray-700 hover:text-emerald-600"
                  >
                    {item.label}
                  </button>
                ))}

              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
