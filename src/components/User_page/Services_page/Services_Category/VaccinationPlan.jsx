import {useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import Navbar from '../../Navbar';
import Footer from '../../Footer';
import { Stethoscope,Plus, HelpCircle  } from "lucide-react";
import Checkup_service2 from '../../../../assets/image/Checkup_service2.png'


export default function VaccinationPlan() {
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
                Customize Your Pet's Vaccination Plan
              </motion.h1>
              <motion.p
                {...fadeUp(1)}
                className="mt-3 max-w-xl text-sm leading-6 text-slate-600"
              >
                Select your pet tpye and age to see recommended vaccines and scheduling.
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
              <div className="relative h-full w-full md:h-70 md:w-80">
                <img
                  alt="Vet holding a cat"
                  className="h-full w-full object-cover"
                  src={Checkup_service2}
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
            {/* Top toggles */}
            <div className="px-4 pt-6 sm:px-8 sm:pt-8">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
                {/* Dog/Cat */}
                <div className="flex w-full max-w-md overflow-hidden rounded-full bg-slate-100 p-1 ring-1 ring-slate-200">
                <button
                    className="flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm"
                    style={{ backgroundColor: "#589D92" }}
                >
                    <span className="text-base">🐾</span> Dog
                </button>
                <button className="flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-white">
                    <span className="text-base">🐾</span> Cat
                </button>
                </div>

                {/* Puppy/Adult */}
                <div className="flex w-full max-w-md overflow-hidden rounded-full bg-slate-100 p-1 ring-1 ring-slate-200">
                <button
                    className="flex flex-1 items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm"
                    style={{ backgroundColor: "#589D92" }}
                >
                    Puppy / Kitten
                </button>
                <button className="flex flex-1 items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-white">
                    Adult
                </button>
                </div>
            </motion.div>
            </div>

            {/* Title + main section */}
            <div className="grid gap-6 px-4 pb-7 pt-6 sm:px-8 sm:pb-10 sm:pt-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            {/* Left content */}
            <div className="space-y-5">
                <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05, duration: 0.5, ease: "easeOut" }}
                className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl"
                >
                Recommended Vaccines for Puppies
                </motion.h1>

                {/* Vaccine cards */}
                <div className="space-y-3">
                {[
                    {
                    title: "DHPP",
                    desc: "Distemper, hepatitis, parvovirus, and parainfluenza",
                    note: "Every 3–4 weeks until 16–20 weeks old, then ",
                    accent: "annually",
                    },
                    {
                    title: "Rabies",
                    desc: "Required by law, first dose typically at 12–16 weeks old, then every 1–3 years.",
                    },
                    {
                    title: "Leptospirosis",
                    desc: "Common for active or rural dogs, start at 12–16 weeks old, then ",
                    accent: "annually",
                    },
                ].map((v, i) => (
                    <motion.div
                    key={v.title}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.08, duration: 0.45, ease: "easeOut" }}
                    className="rounded-2xl bg-slate-50/80 p-4 ring-1 ring-slate-200 backdrop-blur sm:p-5"
                    >
                    <div className="flex items-start gap-3">
                        <div
                        className="mt-0.5 grid h-6 w-6 place-items-center rounded-full text-white"
                        style={{ backgroundColor: "#589D92" }}
                        >
                        ✓
                        </div>
                        <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-2">
                            <div className="text-sm font-semibold text-slate-800">{v.title}</div>
                            <div className="text-sm text-slate-600">{v.desc}</div>
                        </div>
                        {(v.note || v.accent) && (
                            <div className="mt-1 text-sm text-slate-600">
                            {v.note}
                            {v.accent && (
                                <span className="font-medium" style={{ color: "#589D92" }}>
                                {v.accent}
                                </span>
                            )}
                            </div>
                        )}
                        </div>
                    </div>
                    </motion.div>
                ))}
                </div>

                {/* Optional vaccines */}
                <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.45, ease: "easeOut" }}
                className="pt-2"
                >
                <div className="text-sm font-semibold" style={{ color: "#b97a57" }}>
                    * Optional Vaccines
                </div>
                <ul className="mt-2 space-y-2 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                    <span className="mt-2 h-2 w-2 rounded-full bg-amber-300/80" />
                    <span>
                        Bordetella — <span className="text-slate-500">Kennel cough</span>
                    </span>
                    </li>
                    <li className="flex items-start gap-2">
                    <span className="mt-2 h-2 w-2 rounded-full bg-amber-300/80" />
                    <span>
                        Lyme — <span className="text-slate-500">Tick-prone areas</span>
                    </span>
                    </li>
                </ul>
                </motion.div>
            </div>

            {/* Right image */}
            <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.5, ease: "easeOut" }}
                className="flex justify-center lg:justify-end"
            >
                <div className="relative w-full max-w-sm">
                <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full blur-2xl opacity-30" style={{ background: "#589D92" }} />
                <div className="overflow-hidden rounded-[999px] bg-slate-100 ring-1 ring-slate-200">
                    <img
                    alt="Puppy and kitten"
                    className="h-56 w-full object-cover sm:h-64"
                    src="https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=1200&q=80"
                    loading="lazy"
                    />
                </div>
                </div>
            </motion.div>
            </div>

            {/* Timeline */}
            <div className="px-4 pb-8 sm:px-8">
            <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.5, ease: "easeOut" }}
                className="rounded-3xl bg-white"
            >
                <div className="relative mt-2 rounded-2xl bg-slate-50/70 p-4 ring-1 ring-slate-200 sm:p-6">
                <div className="grid gap-4 md:grid-cols-4">
                    {[
                    { t: "8 Weeks", a: ["DHPP", "Bordetella"] },
                    { t: "12 Weeks", a: ["DHPP", "Leptospirosis", "Lyme"] },
                    { t: "16 Weeks", a: ["DHPP, B", "Rabies", "optional) Bordetella and Lyme"] },
                    { t: "Annually", a: ["DHPP, Rabies,", "(optional) Bordetella and Lyme"] },
                    ].map((step, i) => (
                    <div key={step.t} className="relative">
                        <div className="flex items-center justify-between">
                        <div className="text-sm font-semibold text-slate-700">{step.t}</div>
                        <div
                            className="grid h-7 w-7 place-items-center rounded-full bg-white ring-1 ring-slate-200"
                            style={{ color: "#589D92" }}
                        >
                            ✓
                        </div>
                        </div>

                        <div className="mt-3 space-y-1 text-sm text-slate-600">
                        {step.a.map((x) => (
                            <div key={x} className="flex items-start gap-2">
                            <span className="mt-2 h-2 w-2 rounded-full bg-emerald-300/70" />
                            <span className={x.includes("optional") ? "text-amber-700" : ""}>
                                {x}
                            </span>
                            </div>
                        ))}
                        </div>

                        {/* connector line (hidden on mobile) */}
                        {i !== 3 && (
                        <div className="pointer-events-none absolute right-[-16px] top-3 hidden h-px w-8 bg-slate-200 md:block" />
                        )}
                    </div>
                    ))}
                </div>

                {/* long line + arrow (desktop) */}
                <div className="pointer-events-none mt-6 hidden items-center gap-3 md:flex">
                    <div className="h-1 w-full rounded-full bg-slate-200" />
                    <div className="text-slate-300">➜</div>
                </div>
                </div>

                {/* CTA */}
                <div className="mt-6 flex flex-col items-center gap-3">
                <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.985 }}
                    className="w-full max-w-md rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-sm sm:text-base"
                    style={{ backgroundColor: "#589D92" }}
                >
                    Schedule Vaccines
                </motion.button>

                <button className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-800">
                    <span className="text-base">📎</span> Upload Vaccination Records
                </button>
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
