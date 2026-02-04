import React from 'react'
import { motion } from "framer-motion";
import {items} from '../../../data/sevice_page'



    const wrap = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
    };

    const card = {
    hidden: { opacity: 0, y: 16, scale: 0.99 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45 } },
    };
export default function Services_ListPage() {
  return (
    <section className="min-h-screen ">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-3xl font-semibold tracking-tight text-slate-800 sm:text-5xl">
            General Checkups
          </h1>
          <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
            Regular health exams are key to detecting and preventing issues
            before they become serious. Our checkups include:
          </p>
        </motion.div>

        {/* Soft background blobs */}
        <div className="relative mt-8">
          <div className="pointer-events-none absolute -left-10 -top-10 h-64 w-64 rounded-full bg-emerald-100/60 blur-3xl" />
          <div className="pointer-events-none absolute -right-12 -top-16 h-72 w-72 rounded-full bg-teal-100/60 blur-3xl" />

          {/* List */}
          <motion.div
            variants={wrap}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative space-y-6"
          >
            {items.map((it, idx) => (
              <motion.article
                key={idx}
                variants={card}
                whileHover={{ y: -3 }}
                className="rounded-[26px] bg-white/75 shadow-[0_10px_30px_rgba(15,23,42,0.10)] ring-1 ring-slate-200/60 backdrop-blur"
              >
                <div
                  className={[
                    "flex flex-col gap-5 p-5 sm:p-8",
                    "md:flex-row md:items-center md:justify-between",
                  ].join(" ")}
                >
                  {/* Left: image + text */}
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45 }}
                      className="shrink-0"
                    >
                      <div className="h-[110px] w-[140px] overflow-hidden rounded-[26px] bg-emerald-50 ring-1 ring-emerald-100 sm:h-[120px] sm:w-[160px]">
                        <img
                          src={it.image}
                          alt={it.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </motion.div>

                    <div className="min-w-0">
                      <h2 className="text-2xl font-semibold text-slate-800 sm:text-3xl">
                        {it.title}
                      </h2>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                        {it.desc}
                      </p>

                      {it.bullets?.length > 0 && (
                        <ul className="mt-4 space-y-2 text-sm text-slate-700 sm:text-base">
                          {it.bullets.map((b, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-200" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Right: button */}
                  <div className="md:pl-6">
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#589D92] px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700 sm:w-auto sm:px-8 sm:text-base"
                    >
                      Book This Service
                      <span className="text-lg transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
