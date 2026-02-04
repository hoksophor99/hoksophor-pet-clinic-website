import {useState} from 'react'
import { motion } from 'framer-motion'

import Adoption_img from '../../../../assets/image/Adoption_img.png'

export default function Hero_page() {
    const tabs = ["View Available Pets", "How Adoption Works"];
    const [active, setActive] = useState(0);
    const DOTS = [
      { size: "h-3 w-3", color: "bg-emerald-300/60" },
      { size: "h-2 w-2", color: "bg-amber-300/60" },
      { size: "h-2 w-2", color: "bg-sky-300/50" },
    ];
  return (
<section className="w-full py-10 sm:py-14">
  <div className="mx-auto max-w-6xl px-4">
    {/* Hero Card */}
    <div className="relative">
      {/* Animated dots background */}
      <div className="pointer-events-none absolute inset-0 opacity-100">
        {Array.from({ length: 30 }).map((_, i) => {
          const dot = DOTS[i % DOTS.length];

          return (
            <motion.span
              key={i}
              className={`absolute rounded-full ${dot.size} ${dot.color}`}
              style={{
                top: `${Math.random() * 85}%`,
                left: `${Math.random() * 85}%`,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: [0.25, 0.7, 0.25],
                y: [0, -6, 0],
                scale: [0.9, 1.05, 0.9],
              }}
              transition={{
                duration: 3.8 + (i % 6) * 0.25,
                repeat: Infinity,
                ease: "easeInOut",
                delay: (i % 10) * 0.12,
              }}
            />
          );
        })}
      </div>

      <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center gap-6 px-6 py-8 sm:px-10 sm:py-10">
        {/* LEFT: Text */}
        <motion.div
          className="text-center lg:text-left"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-800 leading-tight">
            Find a New <span className="text-[#589D92]">Best Friend</span>
          </h1>

          <p className="mt-3 text-sm sm:text-base text-slate-500 max-w-xl mx-auto lg:mx-0">
            Meet adorable pets waiting for a loving home— vet-checked and ready.
          </p>

          <motion.div
            className="mt-6 flex justify-center lg:justify-start"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
          >
            {/* Outer pill */}
            <div className="relative w-full sm:w-auto rounded-full bg-white/60 ring-1 ring-[#589D92] black/10 p-1 backdrop-blur-sm">
              {/* Sliding green pill */}
              <motion.div
                className={[
                  "absolute top-1 bottom-1 left-1 rounded-full bg-[#589D92]",
                  "shadow-sm",
                ].join(" ")}
                style={{
                  width: "calc(50% - 0.25rem)",
                }}
                animate={{
                  x: `calc(${active * 100}% )`,
                }}
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
              />

              {/* Buttons */}
              <div className="relative grid grid-cols-2">
                {tabs.map((label, idx) => (
                  <motion.button
                    key={label}
                    type="button"
                    onClick={() => setActive(idx)}
                    className={[
                      "px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium",
                      "transition-colors duration-200",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#589D92]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white/50",
                      active === idx
                        ? "text-white"
                        : "text-slate-600 hover:text-slate-800",
                    ].join(" ")}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 420, damping: 24 }}
                  >
                    {label}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT: Image */}
        <motion.div
          className="flex justify-center lg:justify-end"
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          {/* Put your image here (right side) */}
          <motion.img
            src={Adoption_img}
            alt="A dog and a cat ready for adoption"
            className="w-full max-w-[520px] object-contain"
            initial={{ scale: 0.98 }}
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
          />
        </motion.div>
      </div>
    </div>
  </div>
</section>
  )
}
