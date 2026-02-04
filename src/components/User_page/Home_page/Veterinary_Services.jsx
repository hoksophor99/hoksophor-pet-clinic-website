import React from "react";
import { motion } from "framer-motion";
import {services} from '../../../data/home_page'
import {useNavigate} from 'react-router-dom'


export default function Veterinary_Services() {
  const navigate= useNavigate();

  return (
    <section className="relative py-12 sm:py-16">
      {/* <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />
        <div className="absolute left-1/3 -bottom-28 h-80 w-80 rounded-full bg-emerald-100/40 blur-3xl" />
      </div> */}

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: "spring", stiffness: 140, damping: 16 }}
          className="text-center"
        >
          <h2 className="text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
            Our Veterinary Services
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-500 sm:text-base">
            Comprehensive care for your beloved pets.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.06 } },
          }}
          className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {services.map((s) => (
            <motion.article
              key={s.title}
              onClick={() => navigate(s.path)}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") navigate(s.path);
              }}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { type: "spring", stiffness: 140, damping: 16 },
                },
              }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.985 }}
              className="group relative overflow-hidden rounded-3xl bg-white/70 shadow-[0_18px_45px_-30px_rgba(0,0,0,0.35)] ring-1 ring-black/5 backdrop-blur"
            >
              <div className="p-4 pb-0">
                <div className="relative overflow-hidden rounded-2xl bg-slate-100">
                  <motion.img
                    src={s.img}
                    alt={s.title}
                    className="h-44 w-full object-cover sm:h-48"
                    initial={{ scale: 1.02 }}
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/10 via-transparent to-transparent opacity-70" />
                </div>
              </div>

              <div className="px-5 pb-6 pt-4">
                <div className="flex items-center gap-2 text-emerald-600">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-200/60">
                    <s.Icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="text-lg font-semibold text-slate-800">
                    {s.title}
                  </h3>
                </div>

                <p className="mt-2 text-sm font-medium text-slate-500">
                  {s.subtitle}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-500">{s.desc}</p>
              </div>

              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-200/30 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.article>
          ))}
        </motion.div>
        <div className="flex justify-center mt-12">
          <motion.button
          onClick={()=> navigate('/services')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#589D92] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400/60"
                >
            See More
          </motion.button>
        </div>

      </div>
    </section>
  )
}
