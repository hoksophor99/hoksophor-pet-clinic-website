import React,{ useEffect, useMemo, useState } from 'react'
import {features} from '../../../data/sevice_page'
import {motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle2, CalendarDays, ChevronRight, Phone } from "lucide-react";



export default function WhyChooseOurServices() {
    const PRIMARY = "#589D92";
  const [open, setOpen] = useState(false);
  const [activeKey, setActiveKey] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // --- Modal content (4 different popups) ---
  const MODALS = useMemo(
    () => ({
      experienced: {
        icon: "🩺",
        title: "Experienced Veterinarians",
        intro:
          "Your pet is in trusted hands. We provide accurate diagnosis and personalized care for better outcomes.",
        sections: [
          {
            heading: "What This Means for You",
            items: [
              "Thorough exams & clear explanations",
              "Personalized, empathetic care plans",
              "Follow-up support you can count on",
            ],
          },
          {
            heading: "How We Deliver It",
            items: [
              "Our veterinarians are fully licensed and supported by skilled nurses and technicians.",
              "Continuing education to stay updated with the latest in veterinary medicine.",
            ],
          },
          {
            heading: "FAQ",
            items: [
              "What qualifications do your veterinarians have?",
              "How do you handle nervous pets?",
              "Can we meet the veterinarian?",
            ],
          },
        ],
        cta: { label: "Book Appointment", type: "book" },
        links: ["Contact Us", "View Services"],
      },

      equipment: {
        icon: "🖥️",
        title: "Modern Equipment",
        intro:
          "We use the latest technology for faster diagnosis and safer treatments for your pet.",
        sections: [
          {
            heading: "Tools We Use",
            items: [
              "Digital X-ray",
              "Ultrasound",
              "In-house lab testing",
              "Monitoring equipment for anesthesia safety",
            ],
          },
          {
            heading: "Why It Matters",
            items: ["Quicker diagnosis", "Less stress for pets", "Better surgical safety"],
          },
          {
            heading: "FAQ",
            items: [
              "What qualifications do your veterinarians have?",
              "How do you handle nervous pets?",
              "Can we meet the veterinarian?",
            ],
          },
        ],
        cta: { label: "Book Appointment", type: "book" },
        links: ["Contact Us", "See Services"],
      },

      gentle: {
        icon: "🤝",
        title: "Gentle Handling",
        intro:
          "We make vet visits as low-stress as possible to keep your pet calm and comfortable.",
        sections: [
          {
            heading: "Our Approach",
            items: [
              "Fear-free, low-stress techniques",
              "Calm rooms, gentle restraint",
              "Treats & breaks if needed",
            ],
          },
          {
            heading: "For Nervous Pets",
            items: ["Pre-visit tips", "Optional calming aids (if offered)"],
          },
        ],
        cta: { label: "Book Appointment", type: "book" },
        links: ["Contact Us", "Read care tips"],
      },

      emergency: {
        icon: "🚨",
        title: "Emergency Support",
        intro:
          "We’re here for fast, urgent care during critical moments for your pet.",
        sections: [
          {
            heading: "What Counts as an Emergency",
            items: [
              "Trouble breathing or seizures",
              "Severe bleeding or trauma",
              "Persistent vomiting or diarrhea",
            ],
          },
          {
            heading: "For Urgent Needs",
            items: [
              "Call us immediately at: (555) 123-4567",
              "Follow our directions & check our hours",
              "Bring ID, any meds, and medical history",
            ],
          },
          {
            heading: "If After Hours",
            items: [
              "Referral ER info: (555) 987-6543",
              "If we’re closed, call the referral emergency pet hospital first.",
            ],
          },
        ],
        cta: { label: "Call Now", type: "call" },
        links: ["Contact Us", "Get directions"],
      },
    }),
    []
  );
  
  // Map your features titles to modal keys
  const keyFromFeatureTitle = (title) => {
    if (title === "Experienced\nVeterinarians") return "experienced";
    if (title === "Modern\nEquipment") return "equipment";
    if (title === "Gentle Handling") return "gentle";
    if (title === "Emergency\nSupport") return "emergency";
    return null;
  };

  const active = activeKey ? MODALS[activeKey] : null;
  return (
    <section className="w-full py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-3xl">
          {/* WHY CHOOSE */}
          <div className="relative px-5 py-10 sm:px-10 sm:py-12">
            {/* Header */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h2 className="text-2xl font-semibold text-slate-700 sm:text-3xl">
                Why Choose Our Services
              </h2>
              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                We treat every pet as if they were our own. <span>🐾</span>
              </p>

            </motion.div>

            {/* Feature Cards */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
              {(features || []).map((item, idx) => (
                <motion.div
                  key={idx}
                  onClick={() => {
                    const k = keyFromFeatureTitle(item.title);
                    setActiveKey(k);
                    setOpen(true);
                  }}
                  className="cursor-pointer rounded-2xl bg-white/90 px-6 py-6 text-center shadow-[0_10px_30px_rgba(0,0,0,0.08)] ring-1 ring-black/5 backdrop-blur-sm"
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                >
                  <motion.div
                    className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[#589D92]/20"
                    whileHover={{ scale: 1.06 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <img
                      src={item.Image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>

                  <h3 className="mt-4 whitespace-pre-line text-[15px] font-semibold leading-snug text-slate-700">
                    {item.title}
                  </h3>
                  <p className="mt-2 mx-auto max-w-[22ch] text-[12px] leading-relaxed text-slate-500">
                    {item.desc}
                  </p>

                  <motion.button
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#589D92] px-4 py-2 text-xs font-medium text-white shadow-sm hover:opacity-95 active:opacity-90"
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      const k = keyFromFeatureTitle(item.title);
                      setActiveKey(k);
                      setOpen(true);
                    }}
                  >
                    Learn More <span aria-hidden>›</span>
                  </motion.button>
                </motion.div>
              ))}
            </div>

            {/* Modal */}
            <AnimatePresence>
              {open && active && (
                <motion.div
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Backdrop */}
                  <button
                    className="absolute inset-0 bg-black/30"
                    onClick={() => setOpen(false)}
                    aria-label="Close"
                  />

                  {/* Modal card */}
                  <motion.div
                    role="dialog"
                    aria-modal="true"
                    className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/10"
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 18, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  >
                    {/* Header */}
                    <div className="relative bg-gradient-to-b from-slate-50 to-white px-5 py-5 sm:px-6 sm:py-6">
                      <button
                        onClick={() => setOpen(false)}
                        className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-2xl text-slate-500 hover:bg-slate-100"
                      >
                        <X className="h-5 w-5" />
                      </button>

                      <div className="flex items-start gap-4">
                        <div
                          className="grid h-14 w-14 place-items-center rounded-2xl ring-1 ring-black/5 text-2xl"
                          style={{ backgroundColor: `#589D9233` }}
                          aria-hidden
                        >
                          {active.icon}
                        </div>

                        <div className="min-w-0">
                          <h2 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">
                            {active.title}
                          </h2>
                          <p className="mt-2 text-sm leading-6 text-slate-600">
                            {active.intro}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="px-5 pb-6 sm:px-6 sm:pb-7">
                      {active.sections.map((sec, sIdx) => (
                        <div key={sec.heading} className={sIdx === 0 ? "pt-2" : "pt-5"}>
                          <h3 className="text-base font-semibold text-slate-800">
                            {sec.heading}
                          </h3>

                          <ul className="mt-3 space-y-2 text-sm text-slate-700">
                            {sec.items.map((t) => (
                              <li key={t} className="flex items-start gap-3">
                                <CheckCircle2
                                  className="mt-0.5 h-5 w-5 flex-none"
                                  style={{ color: "#589D92" }}
                                />
                                <span className="leading-6">{t}</span>
                              </li>
                            ))}
                          </ul>

                          {sIdx !== active.sections.length - 1 && (
                            <div className="mt-5 h-px w-full bg-slate-200/70" />
                          )}
                        </div>
                      ))}

                      {/* CTA */}
                      <div className="mt-6 flex flex-col items-center gap-3">
                        <motion.button
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.985 }}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#589D92] px-6 py-3 text-sm font-semibold text-white shadow-sm sm:w-auto"
                        >
                          {active.cta?.type === "call" ? (
                            <Phone className="h-4.5 w-4.5" />
                          ) : (
                            <CalendarDays className="h-4.5 w-4.5" />
                          )}
                          {active.cta?.label || "Book Appointment"}{" "}
                          <ChevronRight className="h-4 w-4" />
                        </motion.button>

                        <div className="text-sm text-slate-600">
                          <button className="hover:text-slate-800">
                            {active.links?.[0] || "Contact Us"}
                          </button>
                          <span className="mx-2 text-slate-300">|</span>
                          <button className="hover:text-slate-800">
                            {active.links?.[1] || "View Services"}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="pointer-events-none h-8 bg-gradient-to-t from-slate-50 to-transparent" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pricing */}
            <motion.div
              className="mt-10 rounded-3xl bg-white/75 px-6 py-8 shadow-lg backdrop-blur-sm sm:mt-12 sm:px-10 sm:py-9"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#589D92]/15 text-xl">
                  🧾
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-700 sm:text-2xl">
                    Transparent Pricing
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    We believe in clear and fair pricing for our care.
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-slate-600">
                    <li className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-[#589D92]" />
                      <span>
                        <span className="font-medium">General Checkups:</span>{" "}
                        <span className="font-semibold text-[#589D92]">$50–$70</span>
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-[#589D92]" />
                      <span>
                        <span className="font-medium">Vaccinations:</span>{" "}
                        <span className="font-semibold text-[#589D92]">$20–$40</span>
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-[#589D92]" />
                      <span>
                        <span className="font-medium">
                          Surgery &amp; Other Procedures:
                        </span>{" "}
                        By consultation
                      </span>
                    </li>
                  </ul>

                  <p className="mt-4 text-xs text-slate-500 sm:text-sm">
                    Custom care plans available after an initial consultation
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
