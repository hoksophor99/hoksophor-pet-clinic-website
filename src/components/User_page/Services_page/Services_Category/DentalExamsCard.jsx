import {useState} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Dot, ChevronRight, Stethoscope,Plus, HelpCircle } from "lucide-react";
import Navbar from "../../Navbar";
import Footer from "../../Footer";
import Checkup_service1 from '../../../../assets/image/Checkup_service1.png'



export default function DentalExamsCard() {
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
                Dental Exams for Pets
              </motion.h1>
              <motion.p
                {...fadeUp(1)}
                className="mt-3 max-w-xl text-sm leading-6 text-slate-600"
              >
                Keep your pet’s teeth and gums healthy. Schedule an exam to assess
                the need for dental cleaning.
              </motion.p>

              <motion.div
                {...fadeUp(2)}
                className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white/70 px-3 py-2 text-xs font-medium text-slate-600 ring-1 ring-slate-200 backdrop-blur"
              >
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-200/60"
                  style={{ color: PRIMARY }}
                >
                  <Stethoscope className="h-4.5 w-4.5" />
                </span>
                Gentle dental care • Modern monitoring
              </motion.div>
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
                  src={Checkup_service1}
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-radial from-white/0 via-white/0 to-white/30" />
              </div>
              <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full blur-2xl opacity-35" style={{ background: PRIMARY }} />
            </motion.div>
          </div>
      </div>

      {/* content */}
      <div className="min-h-screen bg-slate-50 p-4 sm:p-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto w-full overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200"
        >
          {/* Top */}


          {/* Middle: Signs */}
          <div className="px-5 pb-6 sm:px-10 sm:pb-8">
            <motion.div
              {...fadeUp(3)}
              className="rounded-3xl bg-slate-50/70 p-5 ring-1 ring-slate-200 backdrop-blur sm:p-10 mt-10"
            >
              <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                {/* Left list */}
                <div>
                  <h2 className="text-base font-semibold text-slate-800 sm:text-lg">
                    Signs of Dental Disease:
                  </h2>

                  <ul className="mt-4 space-y-3 text-sm text-slate-600">
                    {[
                      "Bad breath or visible tartar",
                      "Drooling or pawing at the mouth",
                      "Red, swollen, or bleeding gums",
                      "Difficulty chewing or dropping food",
                      "Loose or broken teeth",
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-3">
                        <span className="mt-1.5 inline-flex h-2 w-2 flex-none rounded-full bg-amber-300/80" />
                        <span className="leading-6">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right images */}
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      label: "Healthy",
                      img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80",
                    },
                    {
                      label: "Dental Disease",
                      img: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=900&q=80",
                    },
                  ].map((x, i) => (
                    <motion.div
                      key={x.label}
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ delay: 0.08 * i, duration: 0.45, ease: "easeOut" }}
                      className="text-center"
                    >
                      <div className="text-xs font-semibold text-slate-600">
                        {x.label}
                      </div>
                      <div className="mx-auto mt-2 h-28 w-28 overflow-hidden rounded-full bg-white ring-1 ring-slate-200 sm:h-32 sm:w-32">
                        <img
                          alt={x.label}
                          src={x.img}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom: Included + Estimate */}
          <div className="grid gap-6 px-5 pb-7 sm:px-8 sm:pb-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            {/* Included */}
            <motion.section {...fadeUp(4)} className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-800">
                What’s Included in a Dental Exam
              </h2>

              <ul className="mt-3 space-y-3">
                {[
                  "Oral exam and full-mouth X-rays",
                  "Anesthesia and monitoring for safety",
                  "Estimate provided for dental procedure",
                  "Aftercare guidance for your pet",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none" style={{ color: PRIMARY }} />
                    <span className="text-sm leading-6 text-slate-700">{t}</span>
                  </li>
                ))}
              </ul>
            </motion.section>

            {/* Estimate card */}
            <motion.aside {...fadeUp(5)} className="space-y-4">
              <div className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200 sm:p-6">
                <div className="text-sm font-semibold text-slate-800">
                  Estimate Required
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Typical dental cleanings vary. An estimate will be provided after the exam.
                </p>

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  className="mt-4 w-full rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-sm"
                  style={{ backgroundColor: PRIMARY }}
                >
                  Request a Cost Estimate*
                </motion.button>

                <p className="mt-3 text-xs text-slate-500">
                  * No obligation. Pricing discussed at consultation.
                </p>
              </div>
            </motion.aside>
          </div>

          {/* CTA */}
          <div className="px-5 pb-8 sm:px-8">
            <motion.div {...fadeUp(6)} className="flex flex-col items-center gap-3">
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                className="w-full max-w-md rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-sm sm:text-base"
                style={{ backgroundColor: PRIMARY }}
              >
                Book Dental Exam
              </motion.button>

              <button
                className="inline-flex items-center gap-2 text-sm font-medium"
                style={{ color: PRIMARY }}
              >
                Request Pricing / Estimate <ChevronRight className="h-4 w-4" />
              </button>
            </motion.div>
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
