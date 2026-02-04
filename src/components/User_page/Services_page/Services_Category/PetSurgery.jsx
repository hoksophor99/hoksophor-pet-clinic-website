import {useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import { Stethoscope,Plus, HelpCircle  } from "lucide-react";
import Navbar from '../../Navbar';
import Footer from '../../Footer';
import Checkup_service3 from '../../../../assets/image/Checkup_service3.png'


export default function PetSurgery() {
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
                Pet Surgery & Consultations
              </motion.h1>
              <motion.p
                {...fadeUp(1)}
                className="mt-3 max-w-xl text-sm leading-6 text-slate-600"
              >
                Expert surgical care for your pet. Request a concultation for any concerns requiring surgery.
              </motion.p>
            </div>

            {/* Hero circle image */}
            <motion.div
              {...fadeUp(2)}
              className="relative mx-auto w-full max-w-sm lg:max-w-none"
            >
              <div className="relative h-full w-full md:h-70 md:w-80">
                <img
                  alt="Vet holding a cat"
                  className="h-full w-full object-cover"
                  src={Checkup_service3}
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
            {/* Top section */}
            <div className="grid gap-5 px-4 pt-6 sm:px-8 sm:pt-8 lg:grid-cols-[1.25fr_0.75fr]">
            {/* Common Conditions */}
            <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05, duration: 0.5, ease: "easeOut" }}
                className="rounded-3xl bg-slate-50/80 p-5 ring-1 ring-slate-200 backdrop-blur sm:p-6"
            >
                <h2 className="text-lg font-semibold text-slate-800">
                Common Conditions We Treat:
                </h2>

                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {[
                    "Tumor/mass removals",
                    "Spay and neuter",
                    "Foreign body removals",
                    "Bladder stone treatment",
                    "Orthopedic surgery",
                    "Exploratory surgery",
                    "Dental extractions",
                ].map((t) => (
                    <li key={t} className="flex items-start gap-3">
                    <span
                        className="mt-0.5 grid h-5 w-5 place-items-center rounded-full text-white"
                        style={{ backgroundColor: "#589D92" }}
                    >
                        ✓
                    </span>
                    <span className="leading-6">{t}</span>
                    </li>
                ))}
                </ul>
            </motion.div>

            {/* Estimate Required */}
            <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.5, ease: "easeOut" }}
                className="rounded-3xl bg-slate-50/80 p-5 ring-1 ring-slate-200 backdrop-blur sm:p-6"
            >
                <h2 className="text-lg font-semibold text-slate-800">Estimate Required</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                Costs vary depending on the procedure. Please schedule a consult to receive a
                customized estimate.
                </p>

                <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                className="mt-5 w-full rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-sm"
                style={{ backgroundColor: "#589D92" }}
                >
                Request a Cost Estimate*
                </motion.button>

                <p className="mt-3 text-xs text-slate-500">
                * No obligation. Pricing discussed at consultation
                </p>
            </motion.div>
            </div>

            {/* Safety & Testing Before Surgery */}
            <div className="px-4 pb-6 pt-6 sm:px-8 sm:pb-8">
            <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.5, ease: "easeOut" }}
                className="rounded-3xl bg-white"
            >
                <div className="rounded-3xl bg-gradient-to-b from-slate-50/70 to-white p-5 ring-1 ring-slate-200 sm:p-6">
                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                    <div>
                    <h2 className="text-xl font-semibold tracking-tight text-slate-800">
                        Safety &amp; Testing Before Surgery
                    </h2>

                    <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                        {[
                        "Pre-anesthetic blood tests to check organ function",
                        "Vet-monitored anesthesia for patient safety",
                        "IV fluids, monitoring & advanced care",
                        ].map((t) => (
                        <li key={t} className="flex items-start gap-3">
                            <span
                            className="mt-0.5 grid h-5 w-5 place-items-center rounded-full text-white"
                            style={{ backgroundColor: "#589D92" }}
                            >
                            ✓
                            </span>
                            <span className="leading-6">{t}</span>
                        </li>
                        ))}
                    </ul>
                    </div>

                    {/* Illustration (swap with your asset if you have one) */}
                    <div className="flex justify-center lg:justify-end">
                    <div className="relative w-full max-w-sm">
                        <div
                        className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 rounded-full blur-2xl opacity-25"
                        style={{ background: "#589D92" }}
                        />
                        <div className="overflow-hidden rounded-3xl bg-slate-100 ring-1 ring-slate-200">
                        <img
                            alt="Surgery safety illustration"
                            className="h-44 w-full object-cover sm:h-52"
                            src="https://images.unsplash.com/photo-1580281658628-6f9a4b07a8b5?auto=format&fit=crop&w=1200&q=80"
                            loading="lazy"
                        />
                        </div>
                    </div>
                    </div>
                </div>

                {/* 3 columns */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                    {
                        title: "Safety & Testing\nBefore Surgery",
                        bullets: [
                        "Pre-anesthetic blood tests to check organ function",
                        "Vet-monitored anesthesia for patient safety",
                        ],
                        img: "https://images.unsplash.com/photo-1580281658628-6f9a4b07a8b5?auto=format&fit=crop&w=800&q=80",
                    },
                    {
                        title: "How to Prepare",
                        bullets: [
                        "No food after 10 PM the night before",
                        "Bring vet records and medications if relevant",
                        ],
                        img: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=800&q=80",
                    },
                    {
                        title: "Recovery & Aftercare",
                        bullets: [
                        "Most pets go home the same day",
                        "We’ll provide pain management meds and at-home care instructions",
                        ],
                        img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80",
                    },
                    ].map((card, i) => (
                    <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                        delay: 0.28 + i * 0.08,
                        duration: 0.5,
                        ease: "easeOut",
                        }}
                        whileHover={{ y: -4 }}
                        className="rounded-3xl bg-white/70 p-5 ring-1 ring-slate-200 backdrop-blur"
                    >
                        <div className="flex items-start gap-4">
                        <div className="h-12 w-12 overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-200">
                            <img
                            src={card.img}
                            alt=""
                            className="h-full w-full object-cover"
                            loading="lazy"
                            />
                        </div>

                        <div className="min-w-0">
                            <div className="whitespace-pre-line text-base font-semibold text-slate-800">
                            {card.title}
                            </div>

                            <ul className="mt-3 space-y-2 text-sm text-slate-600">
                            {card.bullets.map((b) => (
                                <li key={b} className="flex items-start gap-2">
                                <span className="mt-2 h-2 w-2 rounded-full bg-emerald-300/70" />
                                <span className="leading-6">{b}</span>
                                </li>
                            ))}
                            </ul>
                        </div>
                        </div>
                    </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-7 flex flex-col items-center gap-3">
                    <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.985 }}
                    className="w-full max-w-md rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-sm sm:text-base"
                    style={{ backgroundColor: "#589D92" }}
                    >
                    Request Consultation
                    </motion.button>

                    <button className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-800">
                    <span className="text-base">📞</span> Call for Urgent Surgery
                    </button>
                </div>
                </div>
            </motion.div>
            </div>



                        {/* FQR */}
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

  )
}
