import {useState, useEffect} from 'react'
import {motion} from 'framer-motion'


  const services = [
    { title: "General\nCheckups", desc: "Routine wellness exams", meta: "Approx. 30 min  $50–$70", icon: "🩺", accent: "bg-emerald-100" },
    { title: "Vaccinations", desc: "Core and optional vaccines", meta: "Approx. 20 min  $20–$60", icon: "💉", accent: "bg-amber-100", muted: true },
    { title: "Surgery\nConsultation", desc: "Pre-surgery evaluation", meta: "Approx. 30 min  $60+", icon: "🩹", accent: "bg-teal-100" },
    { title: "Dental Care", desc: "Teeth cleaning & exams", meta: "Approx. 45 min  $150", icon: "🦷", accent: "bg-teal-100" },
    { title: "Grooming", desc: "Baths, nail trims, & more", meta: "Approx. 1 hr", icon: "✂️", accent: "bg-amber-100" },
    { title: "Emergency\nCare", desc: "Urgent, life-saving treatment", meta: "Priority service", icon: "🧰", accent: "bg-orange-100" },
  ];


export default function Booking_SelectService() {
    const [selected, setSelected] = useState(0);
   useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") setSelected((s) => (s + 1) % services.length);
      if (e.key === "ArrowLeft") setSelected((s) => (s - 1 + services.length) % services.length);
      if (e.key === "Enter") alert(`Selected: ${services[selected].title.replace("\n", " ")}`);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, services.length]);
  return (
<div className=" bg-[#F7FBFA] flex items-center justify-center p-5 md:p-20">
  <div className="w-full ">
    {/* Card Shell */}
    <motion.div
      className="relative overflow-hidden rounded-[28px] bg-white/70 backdrop-blur-xl shadow-[0_20px_60px_rgba(9,36,29,0.10)] ring-1 ring-black/5"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* soft blobs */}
      <motion.div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl"
        animate={{ opacity: [0.55, 0.85, 0.55], scale: [1, 1.04, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl"
        animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.35 }}
      />

      {/* Header */}
      <motion.div
        className="flex items-center gap-3 px-6 pt-7 sm:px-10"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-100 ring-1 ring-emerald-200/70">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M7 3v3M17 3v3M4.5 8.5h15"
              stroke="#0f766e"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M6.5 21h11c2 0 3.5-1.5 3.5-3.5v-9C21 6.5 19.5 5 17.5 5h-11C4.5 5 3 6.5 3 8.5v9C3 19.5 4.5 21 6.5 21Z"
              stroke="#0f766e"
              strokeWidth="2"
            />
            <path
              d="M10.5 13.5c0 .7-.6 1.3-1.3 1.3S8 14.2 8 13.5s.6-1.3 1.3-1.3 1.2.6 1.2 1.3Z"
              fill="#0f766e"
            />
          </svg>
        </div>
        <h1 className="text-xl sm:text-3xl font-semibold tracking-tight text-slate-800">
          Select Service
        </h1>
      </motion.div>

      {/* Grid */}
      <div className="px-6 pb-6 pt-6 sm:px-10 sm:pb-10">
        <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
          {services.map((s, i) => {
            const isSelected = i === selected;
            return (
              <motion.button
                key={s.title}
                onClick={() => setSelected(i)}
                className={[
                  "group relative w-full rounded-2xl bg-white/80 p-4 sm:p-5 text-left",
                  "shadow-[0_10px_25px_rgba(2,6,23,0.06)] ring-1 ring-black/5",
                  "transition-all duration-300",
                  "hover:-translate-y-0.5 hover:shadow-[0_16px_35px_rgba(2,6,23,0.10)]",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60",
                  isSelected ? "ring-2 ring-emerald-500/60" : "",
                ].join(" ")}
                initial={{ opacity: 0, y: 14, scale: 0.99 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
              >
                {/* top row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <motion.div
                      className={`grid h-10 w-10 place-items-center rounded-2xl ${s.accent} ring-1 ring-black/5`}
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    >
                      <span className="text-lg">{s.icon}</span>
                    </motion.div>
                    <div>
                      <div className="whitespace-pre-line text-base sm:text-lg font-semibold text-slate-800 leading-5 sm:leading-6">
                        {s.title}
                      </div>
                      <div className="mt-1 text-xs sm:text-sm text-slate-500">
                        {s.desc}
                      </div>
                    </div>
                  </div>

                  {/* small top-right "pill" like price tag */}
                  <div className="hidden sm:block">
                    <div className="rounded-full bg-slate-50 px-3 py-1 text-xs text-slate-500 ring-1 ring-black/5">
                      {s.meta}
                    </div>
                  </div>
                </div>

                {/* meta on small screens */}
                <div className="mt-3 sm:hidden">
                  <div className="inline-flex rounded-full bg-slate-50 px-3 py-1 text-[11px] text-slate-500 ring-1 ring-black/5">
                    {s.meta}
                  </div>
                </div>

                {/* button */}
                <div className="mt-4">
                  <div
                    className={[
                      "group inline-flex w-full items-center justify-center gap-2 rounded-xl",
                      "bg-[#589D92] px-4 py-2.5 text-sm font-medium text-white",
                      "shadow-[0_10px_20px_rgba(16,185,129,0.25)]",
                      "transition-all duration-300",
                      "hover:bg-emerald-700 active:translate-y-[1px] active:shadow-[0_6px_14px_rgba(16,185,129,0.20)]",
                      s.muted ? "opacity-90" : "",
                    ].join(" ")}
                  >
                    Continue
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      <path
                        d="M5 12h12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M13 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>

                {/* selected glow */}
                <div
                  className={[
                    "pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300",
                    "bg-[radial-gradient(60%_60%_at_50%_20%,rgba(16,185,129,0.18),transparent_70%)]",
                    isSelected ? "opacity-100" : "group-hover:opacity-70",
                  ].join(" ")}
                />
              </motion.button>
            );
          })}
        </div>

        {/* bottom continue */}
        <motion.div
          className="mt-6 flex justify-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.06 }}
        >
          <motion.button
            onClick={() =>
              alert(`Continue with: ${services[selected].title.replace("\n", " ")}`)
            }
            className={[
              "group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full",
              "bg-[#589D92] px-8 py-3 text-sm sm:text-base font-semibold text-white",
              "shadow-[0_18px_35px_rgba(16,185,129,0.25)]",
              "transition-all duration-300 hover:bg-emerald-700",
              "active:translate-y-[1px]",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60",
            ].join(" ")}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
          >
            Continue
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              <path
                d="M5 12h12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  </div>
</div>
  )
}
