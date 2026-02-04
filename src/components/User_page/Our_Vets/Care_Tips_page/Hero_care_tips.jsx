import {useState} from 'react'
import {motion} from 'framer-motion'

import Adoption_img from '../../../../assets/image/Adoption_img.png'

export default function Hero_care_tips() {
    // const tabs = ["View Available Pets", "How Adoption Works"];
    // const [active, setActive] = useState(0);
    const DOTS = [
      { size: "h-3 w-3", color: "bg-emerald-300/60" },
      { size: "h-2 w-2", color: "bg-amber-300/60" },
      { size: "h-2 w-2", color: "bg-sky-300/50" },
    ];    
  return ( 
<section className="w-full ">
  <div className="mx-auto max-w-6xl px-4">
    {/* Hero Card */}
    <div className="relative">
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
              initial={{ opacity: 0, scale: 0.85 }}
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
            Pet Care Tips & <span className="text-[#589D92]">Guides</span>
          </h1>

          <p className="mt-3 text-sm sm:text-base text-slate-500 max-w-xl mx-auto lg:mx-0">
            Expert advice to keep your pets happy, healthy, and thriving.
          </p>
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
