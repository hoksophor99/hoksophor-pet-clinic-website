import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../../Navbar";
import Footer from "../../Footer";
import { Leaf, Sparkles,Share2, Heart,ChevronRight } from "lucide-react";


export default function ProfileCard() {
      const pets = [
      {
        id: 1,
        name: "Max",
        img: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 2,
        name: "Luna",
        img: "https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 3,
        name: "Daisy",
        img: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 4,
        name: "Rocky",
        img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 5,
        name: "Rocky",
        img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 6,
        name: "Rocky",
        img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 7,
        name: "Rocky",
        img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80",
      },
    ];

      const photos = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1800&q=80",
      alt: "Golden retriever",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1611003228941-98852ba62227?auto=format&fit=crop&w=1800&q=80",
      alt: "Golden retriever bandana",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1800&q=80",
      alt: "Golden retriever close-up",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=1800&q=80",
      alt: "Golden retriever outdoors",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=1800&q=80",
      alt: "Dog with toy",
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1525253013412-55c1a69a5738?auto=format&fit=crop&w=1800&q=80",
      alt: "Golden retriever home",
    },
  ];

  const [active, setActive] = useState(photos[0]);

  return (
    <>
    <Navbar/>

    <div className="p-4 bg-[#F7FBFA] sm:p-8 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-5xl overflow-hidden rounded-2xl sm:rounded-3xl bg-neutral-900/40 shadow-2xl"
      >
        {/* HERO */}
        <div className="relative h-70 md:h-100 lg:h-120">
          <AnimatePresence mode="wait">
            <motion.img
              key={active.id}
              src={active.src}
              alt={active.alt}
              className="absolute h-full w-full object-cover"
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.01 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </AnimatePresence>

          {/* name */}
          <div className="absolute left-4 bottom-20 sm:left-6 sm:bottom-24 md:left-8 md:bottom-28">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.45, ease: "easeOut" }}
              className="text-white/90 text-4xl sm:text-5xl md:text-6xl font-light tracking-tight"
            >
              Buddy
            </motion.h2>
          </div>
        </div>

        {/* thumbnails */}
        <div className="px-4 pb-4 sm:px-6 sm:pb-6 md:px-8 md:pb-8 -mt-12 sm:-mt-14 md:-mt-16 relative">
          <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {photos.map((p) => {
              const isActive = p.id === active.id;
              return (
                <motion.button
                  key={p.id}
                  onClick={() => setActive(p)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={[
                    "relative shrink-0 rounded-xl sm:rounded-2xl bg-white/10 p-1",
                    "backdrop-blur-md",
                    isActive ? "ring-2 ring-white/70" : "ring-1 ring-white/15 hover:ring-white/30",
                  ].join(" ")}
                  aria-label={`Select photo ${p.id}`}
                >
                  <div className="h-16 w-24 sm:h-20 sm:w-28 md:h-24 md:w-32 overflow-hidden rounded-lg sm:rounded-xl">
                    <img src={p.src} alt={p.alt} className="h-full w-full object-cover" />
                  </div>

                  {/* active glow */}
                  {isActive && (
                    <motion.div
                      layoutId="activeGlow"
                      className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-white/10" />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
    


    <div className="min-h-screen bg-[#F7FBFA] p-4 sm:p-6 md:p-10">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mx-auto w-full max-w-6xl"
      >
        {/* TOP */}
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0">
            <h2 className="text-2xl font-semibold text-slate-900">About</h2>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2">
                <span className="text-slate-400">⌂</span> 2-years <span className="text-slate-300">ol</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-slate-400">☾</span> MaM <span className="text-slate-300">♂</span>
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { label: "Large", tone: "bg-slate-100 text-slate-700" },
                { label: "Golden Retriever", tone: "bg-emerald-50 text-emerald-800" },
                { label: "Size", tone: "bg-slate-100 text-slate-700" },
                { label: "Large", tone: "bg-amber-50 text-amber-800" },
                { label: "Good with Kids", tone: "bg-emerald-50 text-emerald-800" },
                { label: "Huse-Trained", tone: "bg-slate-100 text-slate-700" },
                { label: "Vaccinated", tone: "bg-slate-100 text-slate-700" },
              ].map((t, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.25 }}
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${t.tone}`}
                >
                  <span className="text-slate-400">●</span>
                  {t.label}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="w-full md:w-[420px]">
            <div className="flex flex-col items-stretch gap-3">
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="h-12 w-full rounded-full bg-emerald-600 text-white font-semibold shadow-sm hover:bg-emerald-700"
              >
                Apply
              </motion.button>

              <div className="grid grid-cols-2 gap-3">
                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                  className="h-11 rounded-full border border-slate-200 bg-white text-slate-700 font-medium shadow-sm"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <Heart className="h-4 w-4 text-emerald-600" /> Save
                  </span>
                </motion.button>

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                  className="h-11 rounded-full border border-slate-200 bg-white text-slate-700 font-medium shadow-sm"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <Share2 className="h-4 w-4 text-slate-500" /> Share
                  </span>
                </motion.button>
              </div>

              <a
                href="#"
                className="text-right text-sm text-emerald-700 hover:text-emerald-800"
              >
                Ask a question →
              </a>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-6 h-px w-full bg-slate-100" />

        {/* CONTENT */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="md:col-span-7"
          >
            <h3 className="text-xl font-semibold text-slate-900">About</h3>

            <p className="mt-3 max-w-prose text-slate-600 leading-relaxed">
              Buddy is a super friendly and affectionate Golden Retriever who loves
              to fetch and cuddle. He&apos;s a loyal companion with a sweet and
              playful personality. Buddy is always ready to explore and make new
              friends, whether they&apos;re human or canine!
            </p>

            <div className="mt-6">
            <div className="flex items-center gap-2 text-emerald-800">
                <Leaf className="h-5 w-5" />
                <h4 className="text-lg font-semibold">Ideal Home</h4>
                <Sparkles className="h-4 w-4 text-slate-300" />
            </div>
              <ul className="mt-3 list-disc pl-5 text-slate-600 space-y-2">
                <li>Affectionate family or individual</li>
                <li>Fenced yard for playtime</li>
                <li>Prefers a home with another dog or an active lifestyle</li>
              </ul>
            </div>

            <div className="mt-8">
              <div className="flex items-center gap-2 text-slate-800">
                <Sparkles className="h-4 w-4 text-slate-300" />
                <h4 className="text-lg font-semibold">Why I&apos;m Here</h4>
                <Sparkles className="h-4 w-4 text-slate-300" />
              </div>
              <p className="mt-3 max-w-prose text-slate-600 leading-relaxed">
                My owner had to move overseas and wasn&apos;t able to take me along.
                I&apos;m now looking for a new family who&apos;s ready to give me all
                the love I deserve!
              </p>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="md:col-span-5"
          >
            <div className="md:border-l md:border-slate-100 md:pl-8">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  Compatibility
                </h3>

                <div className="mt-4 space-y-3">
                  {[
                    { label: "Good with dogs", value: "Yes" },
                    { label: "Good with cats", value: "Yes" },
                    { label: "Good with kids", value: "Yes" },
                    { label: "Activity needs", value: "Medium Energy" },
                    { label: "Apartment Friendly", value: "Yes" },
                    { label: "Alone time tolerance", value: "Moderate" },
                  ].map((row, i) => (
                    <motion.div
                      key={row.label}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 * i, duration: 0.25 }}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2 text-slate-700">
                        <span className="text-emerald-700">♡</span>
                        <span className="text-sm font-medium">{row.label}</span>
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {row.value}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-semibold text-slate-900">
                  Health &amp; Care
                </h3>

                <div className="mt-4 space-y-3 text-slate-700">
                  {[
                    "Neutered",
                    "Vaccinated",
                    "Microchipped",
                    "No known health issues",
                  ].map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 * i, duration: 0.25 }}
                      className="flex items-center gap-3"
                    >
                      <span className="text-emerald-700">●</span>
                      <span className="text-sm font-medium">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
    <div className="w-full bg-[#F7FBFA] p-4 sm:p-6 md:p-10">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg sm:text-xl font-semibold text-slate-800">
          Similar Pets
        </h3>
      </div>

      {/* Cards row */}
      <div className="flex gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {pets.map((p, i) => (
          <motion.button
            key={p.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 * i, duration: 0.35, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="group relative shrink-0 w-[160px] sm:w-[190px] md:w-[220px] rounded-2xl overflow-hidden bg-slate-100 shadow-sm"
            aria-label={`Open ${p.name}`}
          >
            {/* Image */}
            <div className="relative h-[92px] sm:h-[105px] md:h-[120px]">
              <img
                src={p.img}
                alt={p.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
            </div>

            {/* Name */}
            <div className="bg-white px-3 py-2 text-left">
              <p className="text-sm sm:text-base font-medium text-slate-800">
                {p.name}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
    <Footer/>
    </>

  )
}
