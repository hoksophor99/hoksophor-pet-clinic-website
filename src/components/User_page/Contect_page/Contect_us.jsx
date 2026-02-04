import {useState} from 'react'
import {motion} from 'framer-motion'



export const CONTACT_CARDS = [
  {
    title: "Call Us",
    icon: "📞",
    line1: "(123) 456-7890",
    line2: "Emergency calls welcome",
    btn: "Call Now",
  },
  {
    title: "Email Us",
    icon: "✉️",
    line1: "info@yourvetclinic.com",
    line2: "We reply within 24 hours.",
    btn: "Send Email",
  },
  {
    title: "Visit Us",
    icon: "📍",
    line1: "1234 Pet Street, Suite 100",
    line2: "City, State, 12345",
    btn: "Get Directions",
  },
  {
    title: "Opening Hours",
    icon: "🕒",
    line1: "Mon–Sat: 8am–6pm",
    line2: "Sun: 9am–2pm",
    btn: "Get Directions",
  },
];

export default function Contect_us() {
    const [subject, setSubject] = useState("General Question");
  return (
<section className="w-full py-5">
  <div className="mx-auto px-5 md:px-20">
    {/* Panel */}
    <motion.div
      className="relative overflow-hidden rounded-3xl shadow-md"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* soft blobs */}
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <motion.div
          className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl"
          animate={{ opacity: [0.55, 0.85, 0.55], scale: [1, 1.04, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl"
          animate={{ opacity: [0.5, 0.82, 0.5], scale: [1, 1.05, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.35 }}
        />
        <motion.div
          className="absolute left-1/3 -bottom-28 h-80 w-80 rounded-full bg-emerald-100/40 blur-3xl"
          animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.03, 1] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
        />
      </div>

      <div className="relative p-5 sm:p-8">
        {/* Header */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="h-12 w-12 rounded-2xl bg-[#589D92]/15 flex items-center justify-center text-xl">
            💗
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800">
            Contact Us
          </h2>
        </motion.div>

        {/* Top cards */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CONTACT_CARDS.map((c, idx) => (
            <motion.div
              key={c.title}
              className="rounded-2xl bg-white/80 ring-1 ring-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-5"
              initial={{ opacity: 0, y: 16, scale: 0.99 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <motion.div
                    className="h-12 w-12 rounded-2xl bg-[#589D92]/15 flex items-center justify-center text-xl"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <span aria-hidden>{c.icon}</span>
                  </motion.div>
                  <h3 className="text-lg font-semibold text-slate-800">
                    {c.title}
                  </h3>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-slate-800 font-medium">{c.line1}</p>
                <p className="mt-1 text-sm text-slate-500">{c.line2}</p>
              </div>

              <motion.button
                className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#589D92] px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:opacity-95 active:opacity-90"
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
              >
                {c.btn} <span aria-hidden>›</span>
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Map + Form */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {/* Map */}
          <motion.div
            className="rounded-2xl overflow-hidden bg-white/80 ring-1 ring-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <div className="relative aspect-[16/10] bg-slate-100">
              {/* Simple "map" placeholder (swap with iframe/google map later) */}
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(0deg,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:24px_24px]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-2">
                  <motion.div
                    className="h-14 w-14 rounded-full bg-orange-500/90 flex items-center justify-center text-white text-2xl shadow-md"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    🐾
                  </motion.div>
                  <p className="text-xs text-slate-600 bg-white/70 px-3 py-1 rounded-full ring-1 ring-black/10">
                    Map Preview
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 flex items-center justify-end">
              <motion.button
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#589D92] px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:opacity-95 active:opacity-90"
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
              >
                Get Directions <span aria-hidden>›</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className="rounded-2xl bg-white/80 ring-1 ring-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-5 sm:p-6"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <h3 className="text-xl font-semibold text-slate-800 text-center">
              Send Us a Message
            </h3>

            <div className="mt-5 space-y-3">
              <input
                className="w-full rounded-lg bg-white/70 ring-1 ring-black/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#589D92]/50"
                placeholder="Full Name"
              />
              <input
                className="w-full rounded-lg bg-white/70 ring-1 ring-black/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#589D92]/50"
                placeholder="Email Address"
              />
              <input
                className="w-full rounded-lg bg-white/70 ring-1 ring-black/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#589D92]/50"
                placeholder="Phone (Optional)"
              />

              {/* Subject */}
              <div className="rounded-lg bg-white/70 ring-1 ring-black/10 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">
                    Subject
                  </span>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="bg-transparent text-sm text-slate-700 outline-none"
                  >
                    <option>General Question</option>
                    <option>Appointment inquiry</option>
                    <option>Emergency</option>
                  </select>
                </div>

                <div className="mt-3 space-y-2">
                  {["General Question", "Appointment inquiry", "Emergency"].map(
                    (opt) => (
                      <label
                        key={opt}
                        className="flex items-center gap-2 text-sm text-slate-700"
                      >
                        <input
                          type="radio"
                          name="subject"
                          checked={subject === opt}
                          onChange={() => setSubject(opt)}
                          className="accent-[#589D92]"
                        />
                        {opt}
                      </label>
                    )
                  )}
                </div>
              </div>
            </div>

            <motion.button
              className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#589D92] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 active:opacity-90"
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
            >
              Send Message <span aria-hidden>›</span>
            </motion.button>

            <p className="mt-2 text-center text-xs text-slate-500">
              For emergencies, please call us directly.
            </p>
          </motion.div>
        </div>

        {/* Emergency banner */}
        <motion.div
          className="mt-6 rounded-2xl bg-orange-100/70 ring-1 ring-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.06 }}
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-orange-200 flex items-center justify-center text-lg">
              ➕
            </div>
            <p className="font-medium text-slate-800">
              Emergency Care Available. 24/7
            </p>
          </div>

          <motion.button
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-orange-200 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:opacity-95 active:opacity-90"
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
          >
            <span aria-hidden>📞</span> Call Emergency Line
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  </div>
</section>
  )
}
