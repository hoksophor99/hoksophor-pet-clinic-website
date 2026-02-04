import React from 'react'
import { motion } from "framer-motion";
import Pet_Service from '../../../assets/image/Pet_Service.png'
import {services} from '../../../data/sevice_page'
import {useNavigate} from 'react-router-dom'

    const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: 0.15 },
    },
    };

    const item = {
    hidden: { opacity: 0, y: 14, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45 } },
    };
      
    const DOTS = [
      { size: "h-3 w-3", color: "bg-emerald-300/60" },
      { size: "h-2 w-2", color: "bg-amber-300/60" },
      { size: "h-2 w-2", color: "bg-sky-300/50" },
    ];
export default function Veterinary_Services() {
  const navigate= useNavigate();
  return (
    
      <div className="mx-auto px-10 py-10 sm:py-14">
        {/* Top area */}
        <div className="relative overflow-hidden rounded-[28px] bg-white/50 p-6 sm:p-10">
          {/* soft watercolor-ish blobs */}
          <div className="pointer-events-none absolute -left-16 -top-20 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 opacity-100">
            {Array.from({ length: 30 }).map((_, i) => {
              const dot = DOTS[i % DOTS.length];

              return (
                <span
                  key={i}
                  className={`absolute rounded-full ${dot.size} ${dot.color}`}
                  style={{
                    top: `${Math.random() * 85}%`,
                    left: `${Math.random() * 85}%`,
                  }}
                />
              );
            })}
          </div>
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-semibold tracking-tight text-slate-800 sm:text-5xl">
                Our Veterinary Services
              </h2>
              <p className="mt-5 max-w-xl text-md leading-6 text-slate-600 sm:text-xl">
                Comprehensive, compassionate care for every stage of your pet’s
                life.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="relative hidden lg:flex"
            >
              <div className="relative">
                     <img
                        src={Pet_Service}
                        alt="Dog"
                        className="h-80 w-full object-contain"
                     />
              </div>
            </motion.div>
          </div>

          {/* Services panel */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative mt-8 rounded-[28px] bg-white/70 p-5 shadow-xl backdrop-blur sm:p-8"
          >
            <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s, idx) => (
                <motion.article
                  key={idx}
                  onClick={()=>navigate(s.path)}
                  role="link"
                  tabIndex={0}
                  onKeyDown={(e)=>{
                    if (e.key === "Enter" || e.key === " ") navigate(s.path);
                  }}
                  variants={item}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl bg-white/85 p-4 shadow-sm ring-1 ring-slate-200/60 transition hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-2xl ring-1 ring-emerald-100">
                        <img
                        src={s.Image}
                        alt={s.title}
                        className="h-9 w-9 object-contain"
                        />
                    </div>

                    <div className="min-w-0">
                      <h3 className="whitespace-pre-line text-base font-semibold leading-5 text-slate-800">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-slate-600 sm:text-sm">
                        {s.desc}
                      </p>

                      <button
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#589D92] px-4 py-2 text-xs font-medium text-white shadow-sm
                                   transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                      >
                        Learn More
                        <span className="transition-transform group-hover:translate-x-0.5">
                          →
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>

        {/* mobile illustration row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
          className="mt-6 flex justify-center gap-3 lg:hidden"
        >
          <div className="grid place-items-center rounded-2xl bg-white/70 p-4 text-4xl shadow-sm">
            🐕
          </div>
          <div className="grid place-items-center rounded-2xl bg-white/70 p-4 text-4xl shadow-sm">
            🐈
          </div>
        </motion.div>
      </div>
 
  )
}
