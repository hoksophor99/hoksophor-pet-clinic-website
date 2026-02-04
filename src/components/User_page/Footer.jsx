import React from "react";
import { motion } from "framer-motion";
import { PawPrint } from "lucide-react";


export default function Footer() {
    const links = ["Home", "Services", "Our Vets"];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full bg-[#D9FFF5]/50"
    >
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          {/* Left: Brand + Address */}
          <div className="min-w-0">
          <div className="flex items-center gap-2 text-[#589D92] font-bold text-xl">
            <PawPrint />
            Paws & Care
          </div>

            <div className="mt-3 space-y-1 text-sm text-slate-500">
              <p>123 Pet Lane,</p>
              <p>City, ST 12345</p>
              <p>(123) 456–7890</p>
            </div>
          </div>

          {/* Middle: Quick Links */}
          <div className="grid grid-cols-2 gap-8 md:gap-14">
            {[0, 1].map((col) => (
              <div key={col}>
                <p className="text-sm font-semibold text-slate-600">
                  Quick Links
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {links.map((t) => (
                    <motion.li
                      key={`${col}-${t}`}
                      whileHover={{ x: 4 }}
                      transition={{ type: "spring", stiffness: 400, damping: 24 }}
                    >
                      <a
                        href="#"
                        className="text-slate-500 hover:text-slate-700"
                      >
                        {t}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Social */}
          <div className="flex items-center gap-3 md:justify-end">
            {["f", "ig"].map((s) => (
              <motion.a
                key={s}
                href="#"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-700/70 text-white shadow-sm"
                aria-label={s === "f" ? "Facebook" : "Instagram"}
              >
                <span className="text-sm font-semibold">
                  {s === "f" ? "f" : "ig"}
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
