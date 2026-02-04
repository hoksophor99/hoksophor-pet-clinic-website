import React ,{useRef} from "react";
import { motion } from "framer-motion";
import Pet_Care from '../../../assets/image/pet_care.png'
import {pets,testimonials} from '../../../data/home_page'
import {useNavigate} from 'react-router-dom'


export default function Adoption() {
    const scrollerRef = useRef(null);
    const navigate= useNavigate();
  const scrollOne = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;

    const card = el.querySelector("[data-card='true']");
    const w = card ? card.getBoundingClientRect().width : 320;

    el.scrollBy({ left: dir * (w + 16), behavior: "smooth" });
  };

  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-xl"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-slate-800 sm:text-3xl">
            Find a New Best Friend
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Looking to adopt? Here are some adorable pets waiting for a loving home.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.12 } },
          }}
          className="mt-7 grid gap-5 sm:mt-9 sm:grid-cols-2 lg:grid-cols-3"
        >
          {pets.map((p) => (
            <motion.article
              key={p.name}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
              }}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative rounded-3xl bg-white shadow-[0_10px_30px_rgba(15,23,42,0.10)] ring-1 ring-black/5"
            >
              <div className="p-3">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="h-44 w-full object-cover sm:h-48"
                    loading="lazy"
                  />

                  {/* {p.liked && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow ring-1 ring-black/5"
                      aria-hidden="true"
                    >
                      <span className="text-lg">🤍</span>
                    </motion.div>
                  )} */}
                </div>
              </div>

              <div className="px-5 pb-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800">{p.name}</h3>
                    <p className="mt-0.5 text-xs text-slate-500">{p.age} • {p.age}</p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 ring-1 ring-black/5">
                    <span aria-hidden="true">🐾</span>
                  </div>
                </div>

                <div className="mt-3 space-y-1.5 text-sm text-slate-600">
                  {p.desc.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>

                <div className="mt-5">
                  <motion.button
                    onClick={()=> navigate("/profile_card")}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={[
                      "w-full rounded-full px-4 py-2.5 text-sm font-semibold transition",
                      p.filled
                        ? "bg-emerald-700/75 text-white hover:bg-emerald-700"
                        : "bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-[#589D92]",
                    ].join(" ")}
                    type="button"
                  >
                    {p.cta}
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
            <div className="flex justify-center mt-12">
                  <motion.button
                  onClick={()=> navigate('/adoption')}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#589D92] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400/60"
                        >
                    See More
                  </motion.button>
              </div>

        {/* feedback */}
        <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, ease: "easeOut", delay: 0.05 }}
        className="mt-12 sm:mt-16"
        >
        <div className="text-center">
            <h3 className="text-xl font-semibold text-slate-800 sm:text-2xl">
            What Pet Owners Say
            </h3>
            <p className="mt-1 text-sm text-slate-600">
            Testimonials from our happy clients.
            </p>
        </div>

        <div className="mx-auto mt-6 max-w-4xl">
            <div className="relative">
            {/* Prev/Next buttons */}
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center">
                <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollOne(-1)}
                className="pointer-events-auto ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 ring-1 ring-black/5 hover:bg-slate-200"
                type="button"
                aria-label="Previous testimonial"
                >
                ‹
                </motion.button>
            </div>

            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center">
                <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollOne(1)}
                className="pointer-events-auto mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 ring-1 ring-black/5 hover:bg-slate-200"
                type="button"
                aria-label="Next testimonial"
                >
                ›
                </motion.button>
            </div>

            {/* Scroll area */}
            <div
                ref={scrollerRef}
                className="flex gap-4 overflow-x-auto scroll-smooth px-1 pb-2
                        snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none]"
            >
                <style>{`div::-webkit-scrollbar{display:none;}`}</style>

                {testimonials.map((t, idx) => (
                <div
                    key={idx}
                    data-card="true"
                    className="snap-center shrink-0 w-[92%] sm:w-[75%] lg:w-full"
                >
                    <div className="rounded-3xl bg-white p-5 sm:p-7">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                        <div className="flex items-center gap-3">
                        <img
                            src={t.avatar}
                            alt={t.name}
                            className="h-12 w-12 rounded-full object-cover ring-2 ring-white"
                            loading="lazy"
                        />
                        <div>
                            <p className="text-sm font-semibold text-slate-800">
                            {t.name}
                            </p>
                            <p className="text-xs text-slate-500">{t.pet}</p>
                        </div>
                        </div>

                        <div className="flex-1">
                        <p className="text-sm leading-relaxed text-slate-700">
                            <span className="mr-1 text-emerald-700">“</span>
                            {t.quote}
                            <span className="ml-1 text-emerald-700">”</span>
                        </p>
                        <div className="mt-2 text-sm" aria-label={`${t.stars} stars`}>
                            {"⭐".repeat(t.stars)}
                        </div>
                        </div>

                    </div>
                    </div>
                </div>
                ))}
            </div>
            </div>
        </div>
        </motion.div>

           {/* Ready to give your pwt the best care?      */}
        <motion.div
          initial={{ opacity: 0, y: 14,scale: 1.02 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          whileHover={{ scale: 1.06 }}
                   
          className="relative mt-20 overflow-hidden rounded-3xl shadow-[0_18px_40px_rgba(15,23,42,0.12)] ring-1 ring-black/5"
        >
          {/* soft gradient background */}
          <div className="absolute inset-0 bg-[#F8EBE6]/60" />

          {/* subtle dots */}
          <div className="pointer-events-none absolute inset-0 opacity-60">
            <span className="absolute left-10 top-10 h-3 w-3 rounded-full bg-emerald-300/60" />
            <span className="absolute left-24 bottom-10 h-2.5 w-2.5 rounded-full bg-sky-300/60" />
            <span className="absolute left-40 top-16 h-2 w-2 rounded-full bg-amber-300/60" />
            <span className="absolute right-40 bottom-14 h-2.5 w-2.5 rounded-full bg-emerald-300/50" />
            <span className="absolute right-24 top-12 h-2 w-2 rounded-full bg-sky-300/50" />
          </div>

          {/* content */}
          <div className="relative flex flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
            {/* left */}
            <div className="max-w-2xl">
              <h3 className="text-2xl font-semibold tracking-tight text-slate-800 sm:text-3xl">
                Ready to Give Your Pet the Best Care?
              </h3>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-[#589D92] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
                type="button"
              >
                Schedule Appointment
              </motion.button>
            </div>

            {/* right image */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
              className="relative w-full sm:w-75"
            >
              <div className="mx-auto w-60 sm:mx-0 sm:ml-auto sm:w-70">
                <img
                  src={Pet_Care}
                  alt="Vet holding a cat"
                  className=" w-full "
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
