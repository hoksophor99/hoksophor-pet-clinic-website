import React, { useMemo, useState } from "react";
import {PETS} from '../../../../data/sevice_page'
import {motion} from 'framer-motion'
import { useNavigate } from "react-router-dom";


    const STEPS = [
    { id: 1, label: "Browse Pets", icon: "🔎" },
    { id: 2, label: "Apply Online", icon: "📝" },
    { id: 3, label: "Meet & Greet", icon: "🤝" },
    { id: 4, label: "Bring Them Home", icon: "🏡" },
    ];
    const FILTERS = ["All", "Dogs", "Cats", "Puppies & Kittens", "Kids", "Pets"];

function badgeClass(kind) {
  // kind: size/energy
  if (kind === "Low Energy") return "bg-[#589D92]/15 text-[#2f6f66]";
  if (kind === "High Energy") return "bg-orange-100 text-orange-700";
  if (kind === "Medium Energy") return "bg-emerald-100 text-emerald-700";

  if (kind === "Small") return "bg-sky-100 text-sky-700";
  if (kind === "Medium") return "bg-[#589D92]/15 text-[#2f6f66]";
  if (kind === "Large") return "bg-slate-200 text-slate-700";

  return "bg-slate-100 text-slate-600";
}

function matchesFilter(pet, filter) {
  if (filter === "All") return true;
  if (filter === "Dogs") return pet.type === "Dogs";
  if (filter === "Cats") return pet.type === "Cats";
  if (filter === "Puppies & Kittens")
    return pet.ageLabel.includes("month") || pet.ageLabel.includes("months");
  // static demo filters (no extra data) — keep them as pass-through:
  if (filter === "Kids") return true;
  if (filter === "Pets") return true;
  return true;
}

export default function PetDirectory() {
  const [query, setQuery] = useState("");
  const navigate =useNavigate();
  const [activeFilter, setActiveFilter] = useState("All");
  const [sort, setSort] = useState("Newest");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    let out = PETS.filter((pet) => matchesFilter(pet, activeFilter)).filter(
      (pet) => {
        if (!q) return true;
        const hay = `${pet.name} ${pet.breed} ${pet.type} ${pet.size} ${pet.energy}`.toLowerCase();
        return hay.includes(q);
      }
    );

    out.sort((a, b) => {
      if (sort === "Newest")
        return new Date(b.createdAt) - new Date(a.createdAt);
      if (sort === "Oldest")
        return new Date(a.createdAt) - new Date(b.createdAt);
      if (sort === "Name (A–Z)") return a.name.localeCompare(b.name);
      if (sort === "Name (Z–A)") return b.name.localeCompare(a.name);
      return 0;
    });

    return out;
  }, [query, activeFilter, sort]);

  return (
    <>
    {/* first card */}
    <section className="w-full py-10 sm:py-5">
      <div className="mx-auto p-5 md:p-20">
        {/* Outer panel */}
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-white/75 shadow-xl p-5"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.div
            className="pointer-events-none absolute -left-16 -top-20 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl"
            animate={{ opacity: [0.55, 0.85, 0.55], scale: [1, 1.04, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl"
            animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.05, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          />
          <div className="pointer-events-none absolute inset-0 opacity-100"></div>

          <div className="relative p-4 sm:p-6">
            {/* Top controls */}
            <motion.div
              className="flex flex-col gap-3 sm:gap-4"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                {/* Search */}
                <div className="flex-1">
                  <label className="sr-only" htmlFor="pet-search">
                    Search
                  </label>
                  <div className="flex items-center gap-2 rounded-full bg-white/70 ring-1 ring-black/10 px-4 py-2.5">
                    <span aria-hidden className="text-slate-500">
                      🔍
                    </span>
                    <input
                      id="pet-search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search by name or breed..."
                      className="w-full bg-transparent outline-none text-sm text-slate-700 placeholder:text-slate-400"
                    />
                  </div>
                </div>

                {/* Sort */}
                <div className="sm:w-[190px]">
                  <label className="sr-only" htmlFor="sort">
                    Sort
                  </label>
                  <div className="rounded-full bg-white/70 ring-1 ring-black/10 px-4 py-2.5">
                    <select
                      id="sort"
                      value={sort}
                      onChange={(e) => setSort(e.target.value)}
                      className="w-full bg-transparent outline-none text-sm text-slate-700"
                    >
                      <option>Newest</option>
                      <option>Oldest</option>
                      <option>Name (A–Z)</option>
                      <option>Name (Z–A)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Filters row */}
              <div className="flex flex-wrap items-center gap-2">
                {FILTERS.map((f) => {
                  const active = activeFilter === f;
                  return (
                    <motion.button
                      key={f}
                      type="button"
                      onClick={() => setActiveFilter(f)}
                      className={[
                        "rounded-full px-4 py-2 text-xs sm:text-sm ring-1 ring-black/10 transition",
                        active
                          ? "bg-[#589D92] text-white"
                          : "bg-white/60 text-slate-600 hover:bg-white/80",
                      ].join(" ")}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 420, damping: 24 }}
                    >
                      {f}
                      {f !== "All" && (
                        <span className="ml-1 text-[10px] opacity-70">▾</span>
                      )}
                    </motion.button>
                  );
                })}

                {/* small extra sort (like screenshot) */}
                <div className="ml-auto hidden md:block">
                  <div className="rounded-full bg-white/60 ring-1 ring-black/10 px-4 py-2 text-xs text-slate-600">
                    Sort: <span className="font-medium">{sort}</span>{" "}
                    <span className="opacity-70">▾</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Grid */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filtered.map((pet, idx) => (
                <motion.article
                  key={pet.id}
                  className="rounded-2xl bg-white/80 ring-1 ring-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.08)] overflow-hidden"
                  initial={{ opacity: 0, y: 16, scale: 0.99 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <motion.img
                      src={pet.img}
                      alt={pet.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    />
                  </div>

                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-slate-800">
                      {pet.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {pet.ageLabel} <span className="mx-1 opacity-50">•</span>{" "}
                      {pet.breed}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <span
                        className={[
                          "inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium",
                          badgeClass(pet.size),
                        ].join(" ")}
                      >
                        {pet.size}
                      </span>
                      <span
                        className={[
                          "inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium",
                          badgeClass(pet.energy),
                        ].join(" ")}
                      >
                        {pet.energy}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {pet.desc}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <motion.button
                        onClick={()=>navigate("/profile_card")}
                        className="rounded-full bg-white/70 ring-1 ring-black/10 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-white"
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 420, damping: 24 }}
                      >
                        View Profile
                      </motion.button>
                      <motion.button
                        className="rounded-full bg-[#589D92] px-4 py-2 text-sm font-medium text-white shadow-sm hover:opacity-95 active:opacity-90"
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 420, damping: 24 }}
                      >
                        Apply
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Empty state */}
            {filtered.length === 0 && (
              <motion.div
                className="mt-10 rounded-2xl bg-white/70 ring-1 ring-black/10 p-8 text-center text-slate-600"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                No pets found. Try a different search or filter.
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>

    {/* second card */}
    <section className="w-full py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4">
        {/* Panel */}
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-[#E0FDF9] shadow-xl"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="relative px-5 sm:px-10 py-8 sm:py-10">
            {/* Title */}
            <motion.h2
              className="text-center text-lg sm:text-xl font-semibold text-slate-700"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              Ready to meet your new best friend?
            </motion.h2>

            {/* Steps */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 items-start">
              {STEPS.map((s, idx) => (
                <motion.div
                  key={s.id}
                  className="relative flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.06 }}
                >
                  {/* dotted connector (hidden on edges & small screens) */}
                  {idx !== STEPS.length - 1 && (
                    <div className="hidden md:block absolute top-7 left-1/2 w-full">
                      <div className="ml-10 h-px w-[calc(100%-2.5rem)] border-t-2 border-dashed border-[#589D92]/35" />
                    </div>
                  )}

                  <motion.div
                    className="h-14 w-14 rounded-2xl bg-white/80 ring-1 ring-black/10 shadow-sm flex items-center justify-center text-2xl"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <span aria-hidden>{s.icon}</span>
                  </motion.div>

                  <div className="mt-2 text-sm text-slate-600">
                    <span className="text-[#589D92] font-semibold">{s.id}.</span>{" "}
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom buttons row */}
            <motion.div
              className="mt-7 flex flex-col lg:flex-row items-center justify-between gap-3"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
            >
              <motion.button
                className="w-full lg:w-auto rounded-full bg-white/60 ring-1 ring-black/10 px-6 py-3 text-sm font-medium text-slate-700 hover:bg-white/80"
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
              >
                How Available Pets
              </motion.button>

              <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-3">
                <motion.button
                  className="w-full sm:w-auto rounded-full bg-[#589D92] px-7 py-3 text-sm font-medium text-white shadow-sm hover:opacity-95 active:opacity-90"
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 420, damping: 24 }}
                >
                  View Available Pets
                </motion.button>
                <motion.button
                  className="w-full sm:w-auto rounded-full bg-white/60 ring-1 ring-black/10 px-7 py-3 text-sm font-medium text-[#589D92] hover:bg-white/80"
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 420, damping: 24 }}
                >
                  Talk to Us
                </motion.button>
              </div>
            </motion.div>

            {/* Right image (optional) */}
            <motion.div
              className="pointer-events-none hidden lg:block absolute right-6 bottom-4"
              initial={{ opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.12 }}
            >
              {/* Replace src with your own image */}
              <img
                src="/images/adoption-cta-pets.png"
                alt=""
                className="w-[140px] object-contain opacity-95"
                loading="lazy"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
    </>

  );
}
