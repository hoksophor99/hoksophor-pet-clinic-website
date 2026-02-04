import React from "react";
import { motion } from "framer-motion";
import {vets} from '../../../data/home_page'
import {useNavigate} from 'react-router-dom'



export default function Meet_OurVeter() {
  const navigate=useNavigate();
  return (
    <section className="relative py-12 sm:py-16">
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ type: "spring", stiffness: 140, damping: 16 }}
          className="text-center"
        >
          <h2 className="text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
            Meet Our Veterinarians
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-500 sm:text-base">
            A compassionate team dedicated to your pet’s health.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.06 } },
          }}
          className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 lg:grid-cols-3"
        >
          {vets.map((v) => (
            <motion.article
              key={v.name}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { type: "spring", stiffness: 140, damping: 16 },
                },
              }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.99 }}
              className="group relative overflow-hidden rounded-[28px] bg-white/70 shadow-[0_18px_45px_-30px_rgba(0,0,0,0.35)] ring-1 ring-black/5 backdrop-blur"
            >
              {/* Image */}
              <div className="relative p-4 pb-0">
                <div className="relative overflow-hidden rounded-2xl bg-slate-100">
                  <motion.img
                    src={v.image}
                    alt={v.alt}
                    className="h-56 w-full object-cover sm:h-60"
                    initial={{ scale: 1.02 }}
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    loading="lazy"
                  />
                </div>

                {/* Years badge */}
                <div className="absolute right-6 top-6">
                  <div className="flex h-14 w-14 flex-col items-center justify-center rounded-2xl bg-white/90 shadow-sm ring-1 ring-black/5">
                    <span className="text-lg font-semibold text-slate-700">
                      {v.years}
                    </span>
                    <span className="text-[10px] font-medium tracking-wide text-slate-400">
                      YEARS
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="px-6 pb-7 pt-5">
                <h3 className="text-xl font-semibold text-slate-800">
                  {v.name},{" "}
                  <span className="font-medium text-slate-500">{v.suffix}</span>
                </h3>

                <p className="mt-1 text-sm font-medium text-emerald-700/80">
                  {v.role}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {v.blurb}
                </p>

                {/* CTA */}
                <motion.button
                  onClick={()=>navigate("/book")}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#589D92] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400/60"
                >
                  <v.CtaIcon className="h-4 w-4" />
                  {v.cta}
                </motion.button>
              </div>

              {/* subtle hover glow */}
              <div className="pointer-events-none absolute -left-12 -bottom-12 h-36 w-36 rounded-full bg-emerald-200/30 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
