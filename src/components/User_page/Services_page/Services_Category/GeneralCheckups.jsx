import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ClipboardList,
  BadgeDollarSign,
  CalendarDays,
  Plane,
  PawPrint,
  Clock,
  FileText,
  ChevronRight,
  Stethoscope,
  CheckCircle2,
  HelpCircle,
  Plus,
} from "lucide-react";
import Navbar from "../../Navbar";
import Footer from "../../Footer";
import Checkup_service from '../../../../assets/image/Checkup_service.png'






export default function GeneralCheckups() {
  const PRIMARY = "#589D92";
    const [openIdx, setOpenIdx] = useState(null);
  const fadeUp = (i = 0) => ({
    initial: { opacity: 0, y: 16 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { delay: 0.08 * i, duration: 0.5, ease: "easeOut" },
    },
  });
    const items = [
      {
        q: "How is anesthesia monitored during surgery?",
        a: "We continuously monitor heart rate, breathing, oxygen levels, blood pressure, temperature, and anesthetic depth throughout the procedure.",
      },
      {
        q: "Can I feed my pet the morning of surgery?",
        a: "Usually no—pets should fast before anesthesia. Your vet will give exact instructions based on your pet’s age, procedure, and medical history.",
      },
      {
        q: "What should I expect during my pet’s recovery?",
        a: "Expect rest, limited activity, and possible mild grogginess. Follow medication and incision-care instructions and contact the clinic if anything seems off.",
      },
      {
        q: "Are there risks with pet surgery?",
        a: "All procedures carry some risk, but we reduce it with pre-op exams, lab work when needed, safe anesthesia protocols, and continuous monitoring.",
      },
    ];


  return (
    <>
    <Navbar/>
        {/* Hero */}

      <div className="relative bg-linear-to-b from-slate-50 to-white px-5 py-6 sm:px-8 sm:py-8">
          {/* subtle confetti dots */}
          <div className="pointer-events-none absolute inset-0 opacity-60">
            <div className="absolute left-6 top-6 h-2 w-2 rounded-full bg-amber-300/60" />
            <div className="absolute right-10 top-10 h-2.5 w-2.5 rounded-full bg-sky-300/60" />
            <div className="absolute right-24 top-16 h-1.5 w-1.5 rounded-full bg-rose-300/60" />
            <div className="absolute left-24 bottom-10 h-2 w-2 rounded-full bg-emerald-300/40" />
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <div className="relative z-10">
              <motion.h1
                {...fadeUp(0)}
                className="text-2xl font-semibold tracking-tight text-slate-800 sm:text-3xl"
              >
                General Checkups
              </motion.h1>
              <motion.p
                {...fadeUp(1)}
                className="mt-3 max-w-xl text-sm leading-6 text-slate-600"
              >
                Priority care for your furry family  member.Comprehensive wellness exams to keep your dog or cat healthy.
              </motion.p>
            </div>

            {/* Hero circle image */}
            <motion.div
              {...fadeUp(2)}
              className="relative mx-auto w-full max-w-sm lg:max-w-none"
            >
              <div className="relative h-full w-full md:h-70 md:w-80 ">
                <img
                  alt="Vet holding a cat"
                  className="h-full w-full object-cover"
                  src={Checkup_service}
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-radial from-white/0 via-white/0 to-white/30" />
              </div>
              <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full blur-2xl opacity-35" style={{ background: PRIMARY }} />
            </motion.div>
          </div>
      </div>

      
      <div className="min-h-screen bg-slate-50 p-4 sm:p-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto w-full overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200"
        >

          {/* Body */}
          <div className="grid gap-6 px-4 pb-6 sm:grid-cols-[1.2fr_0.8fr] sm:gap-8 sm:px-6 sm:pb-8 mt-10">
            {/* Left column */}
            <div className="space-y-6">
              {/* What this includes */}
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.5, ease: "easeOut" }}
                className="rounded-3xl bg-white"
              >
                <h2 className="text-sm font-semibold text-slate-800">
                  What this includes:
                </h2>
                <ul className="mt-3 space-y-2">
                  {[
                    "Head-to-tail physical exam",
                    "Vaccination review and advice",
                    "Diet and weight management guidance",
                    "Parasite screening and prevention",
                    "Annual bloodwork / lab tests",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 flex-none"
                        style={{ color: PRIMARY }}
                      />
                      <span className="text-sm leading-6 text-slate-700">{t}</span>
                    </li>
                  ))}
                </ul>
              </motion.section>

              <div className="h-px w-full bg-slate-200/70" />

              {/* When to Book */}
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34, duration: 0.5, ease: "easeOut" }}
                className="rounded-3xl bg-white"
              >
                <h2 className="text-sm font-semibold text-slate-800">When to Book:</h2>
                <div className="mt-3 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="grid h-9 w-9 place-items-center rounded-2xl bg-slate-100 ring-1 ring-slate-200">
                      <CalendarDays className="h-5 w-5 text-slate-600" />
                    </span>
                    <span className="leading-6">Annual wellness appointment</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="grid h-9 w-9 place-items-center rounded-2xl bg-slate-100 ring-1 ring-slate-200">
                      <PawPrint className="h-5 w-5 text-slate-600" />
                    </span>
                    <span className="leading-6">Start flea/tick, heartworm meds</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="grid h-9 w-9 place-items-center rounded-2xl bg-slate-100 ring-1 ring-slate-200">
                      <Plane className="h-5 w-5 text-slate-600" />
                    </span>
                    <span className="leading-6">Before travel to update vaccines</span>
                  </div>
                </div>
              </motion.section>

              <div className="h-px w-full bg-slate-200/70" />

              {/* What to Expect */}
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
                className="rounded-3xl bg-white"
              >
                <h2 className="text-sm font-semibold text-slate-800">What to Expect:</h2>
                <div className="mt-3 space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-2xl bg-slate-100 ring-1 ring-slate-200">
                      <Clock className="h-5 w-5 text-slate-600" />
                    </span>
                    <span className="leading-6">The visit usually lasts 30–45 minutes.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-2xl bg-slate-100 ring-1 ring-slate-200">
                      <FileText className="h-5 w-5 text-slate-600" />
                    </span>
                    <span className="leading-6">
                      Bring prior vet records and a <b>stool sample</b>, if possible.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-2xl bg-slate-100 ring-1 ring-slate-200">
                      <ClipboardList className="h-5 w-5 text-slate-600" />
                    </span>
                    <span className="leading-6">
                      We&apos;ll discuss diet, behavior, and any concerns you have.
                    </span>
                  </div>
                </div>
              </motion.section>
            </div>

            {/* Right column */}
            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.5, ease: "easeOut" }}
              className="space-y-4"
            >
              {/* Pricing card */}
              <div className="rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-slate-800">Pricing</div>
                    <div className="mt-2 text-xs text-slate-600">
                      Wellness exams starting at:
                    </div>
                  </div>
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white ring-1 ring-slate-200">
                    <BadgeDollarSign className="h-5 w-5 text-slate-600" />
                  </div>
                </div>

                <div
                  className="mt-3 text-4xl font-semibold tracking-tight"
                  style={{ color: PRIMARY }}
                >
                  $65
                </div>

                <button
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium"
                  style={{ color: PRIMARY }}
                >
                  Request an estimate <ChevronRight className="h-4 w-4" />
                </button>

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-4 w-full rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-sm"
                  style={{ backgroundColor: PRIMARY }}
                >
                  Book Visit
                </motion.button>

                <div className="mt-4 flex items-center justify-between rounded-2xl bg-white px-4 py-3 ring-1 ring-slate-200">
                  <div className="text-sm text-slate-700">
                    <div className="font-medium">What to Bring</div>
                    <div className="text-xs text-slate-500">New Patient Form</div>
                  </div>
                  <div className="grid h-9 w-9 place-items-center rounded-2xl bg-slate-50 ring-1 ring-slate-200">
                    <ChevronRight className="h-5 w-5 text-slate-600" />
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
                      <div className="px-10 py-5">
              <div className="flex items-center justify-between px-2 pb-3">
                <div className="flex items-center gap-2 text-slate-700">
                  <span className="grid h-9 w-9 place-items-center rounded-2xl bg-white ring-1 ring-slate-200">
                    <HelpCircle className="h-5 w-5 text-slate-500" />
                  </span>
                  <h2 className="text-sm font-semibold tracking-wide text-slate-700">
                    FAQs
                  </h2>
                </div>

                <button className="grid h-9 w-9 place-items-center rounded-2xl bg-white text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50">
                  <Plus className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-3">
                {items.map((item, i) => {
                  const open = openIdx === i;

                  return (
                    <motion.div
                      key={item.q}
                      layout
                      className="overflow-hidden rounded-2xl bg-white/70 ring-1 ring-slate-200 backdrop-blur"
                    >
                      <button
                        onClick={() => setOpenIdx(open ? null : i)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
                      >
                        <div className="flex items-center gap-3">
                          <span className="grid h-9 w-9 place-items-center rounded-2xl bg-white ring-1 ring-slate-200">
                            <HelpCircle className="h-5 w-5 text-slate-500" />
                          </span>
                          <span className="text-sm font-medium text-slate-700 sm:text-[15px]">
                            {item.q}
                          </span>
                        </div>

                        <motion.span
                          animate={{ rotate: open ? 45 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="grid h-9 w-9 place-items-center rounded-2xl bg-white ring-1 ring-slate-200"
                          style={{ color: PRIMARY }}
                        >
                          <Plus className="h-5 w-5" />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                          >
                            <div className="px-4 pb-4 pt-0 text-sm leading-6 text-slate-600">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="h-px w-full bg-slate-200/70" />
                    </motion.div>
                  );
                })}
              </div> 
            </div>
        </motion.div>
      </div>
    <Footer/>
    </>

  );
}
