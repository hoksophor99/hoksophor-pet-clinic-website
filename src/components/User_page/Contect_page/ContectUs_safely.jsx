import React from 'react'
import {motion} from 'framer-motion'
import { useNavigate } from 'react-router-dom';


const CARDS = [
  {
    title: "Friendly Staff",
    desc: "Our team is kind, caring, and gentle with every pet.",
    img: "/images/friendly-staff.jpg", // replace
    pill: "bg-emerald-100/70",
  },
  {
    title: "Clean & Safe Clinic",
    desc: "Safe, clean spaces designed for comfort and recovery.",
    img: "/images/clean-safe.jpg", // replace
    pill: "bg-teal-100/70",
  },
  {
    title: "Experienced Vets",
    desc: "Trusted experts with years of veterinary experience.",
    img: "/images/experienced-vets.jpg", // replace
    pill: "bg-sky-100/70",
  },
  {
    title: "Pet First Care",
    desc: "Compassionate care, from wellness to urgent needs.",
    img: "/images/pet-first.jpg", // replace
    pill: "bg-orange-100/70",
  },
];
export default function ContectUs_safely() {
  const navigate= useNavigate();
  return (
<section className="w-full py-10 sm:py-14">
  <div className="mx-auto max-w-6xl px-4">
    <div className="relative overflow-hidden ">
      <div className="relative p-5 sm:p-8">
        {/* Top text */}
        <motion.p
          className="text-center text-slate-600 text-sm sm:text-base"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          Your pet&apos;s comfort and safety are always our priority.
        </motion.p>

        {/* Cards */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CARDS.map((c, idx) => (
            <motion.div
              key={c.title}
              className="overflow-hidden rounded-3xl bg-white/85 ring-1 ring-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
              initial={{ opacity: 0, y: 16, scale: 0.99 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
            >
              {/* top image */}
              <div className={`h-28 ${c.pill} relative`}>
                <div className="absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.7),transparent_55%),radial-gradient(circle_at_80%_40%,rgba(255,255,255,0.6),transparent_60%)]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="h-20 w-20 rounded-full bg-white/70 ring-1 ring-black/10 overflow-hidden flex items-center justify-center"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    {/* Use images or keep placeholder */}
                    <img
                      src={c.img}
                      alt={c.title}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <span className="text-2xl text-slate-500">🐾</span>
                  </motion.div>
                </div>
              </div>

              {/* content */}
              <div className="p-5 text-center">
                <h3 className="text-lg font-semibold text-slate-800">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  {c.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-800">
            Ready to Visit Us?
          </h2>

          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <motion.button
              onClick={() => navigate('/book')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#589D92] px-8 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 active:opacity-90"
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
            >
              Book Appointment <span aria-hidden>›</span>
            </motion.button>

            <motion.button
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#E6B77D] px-8 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 active:opacity-90"
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
            >
              Call Now <span aria-hidden>›</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
</section>
  )
}
