import React, { useMemo, useState } from "react";
import {motion} from 'framer-motion'


const CATEGORIES = [
  "All",
  "Health",
  "Nutrition",
  "Training",
  "Grooming",
  "Puppies & Kittens",
  "Senior Pets",
];

const ARTICLES = [
  {
    id: 1,
    category: "Health",
    title: "5 Signs Your Dog Needs a Vet Visit",
    desc: "Is your dog trying to tell you something? Learn how to spot the signs that it's time for a vet visit.",
    read: "6 min read",
    cta: "Read Article",
    featured: true,
    img: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=1400&auto=format&fit=crop",
  },
  {
    id: 2,
    category: "Nutrition",
    title: "How Often Should You Vaccinate Your Cat?",
    desc: "Vaccines are vital to your cat's health. Find out how often your feline friend needs to be vaccinated.",
    read: null,
    cta: "Read Article",
    img: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=1400&auto=format&fit=crop",
  },
  {
    id: 3,
    category: "Nutrition",
    title: "10 Healthy Foods You Can Share with Your Dog",
    desc: "Discover safe, nutritious human foods that your dog can enjoy along with you.",
    read: "5 min read",
    cta: "Read More",
    img: "https://images.unsplash.com/photo-1525253086316-d0c936c814f8?w=1400&auto=format&fit=crop",
  },
  {
    id: 4,
    category: "Grooming",
    title: "Tips for Brushing Your Cat’s Teeth",
    desc: "Keep your cat’s teeth clean and healthy with these easy brushing tips.",
    read: "5 min read",
    cta: "Read More",
    img: "https://images.unsplash.com/photo-1601758123927-1963a06f0c6c?w=1400&auto=format&fit=crop",
  },
  {
    id: 5,
    category: "Training",
    title: "A Guide to Safe and Fun Dog Playdates",
    desc: "Learn how to set up a successful and safe playdate for your furry friend.",
    read: "4 min read",
    cta: "Read More",
    img: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=1400&auto=format&fit=crop",
  },
  {
    id: 6,
    category: "Grooming",
    title: "The Benefits of Regular Grooming for Dogs",
    desc: "Regular grooming helps keep your dog clean, healthy, and happy.",
    read: "4 min read",
    cta: "Read More",
    img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1400&auto=format&fit=crop",
  },
  {
    id: 7,
    category: "Senior Pets",
    title: "How to Keep Your Senior Dog Active & Healthy",
    desc: "Find ways to keep your senior dog healthy, happy, and full of energy.",
    read: "4 min read",
    cta: "Read More",
    img: "https://images.unsplash.com/photo-1558788353-f76d92427f16?w=1400&auto=format&fit=crop",
  },
];

export default function Care_tips() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    const list =
      active === "All"
        ? ARTICLES
        : ARTICLES.filter((a) => a.category === active);

    // Put featured first (like your design)
    const featured = list.find((a) => a.featured);
    if (!featured) return list;

    return [featured, ...list.filter((a) => a.id !== featured.id)];
  }, [active]);

  return (
<section className="w-full ">
  <div className="mx-auto p-5 md:p-20">
    <motion.div
      className="relative overflow-hidden rounded-3xl bg-white/75 shadow-sm"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="relative p-4 sm:p-6">
        <motion.h2
          className="text-xl sm:text-2xl font-semibold text-slate-800"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          Featured Articles
        </motion.h2>

        {/* Filters */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((c) => {
            const isActive = c === active;
            return (
              <motion.button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                className={[
                  "rounded-full px-4 py-2 text-xs sm:text-sm ring-1 ring-black/10 transition",
                  isActive
                    ? "bg-[#589D92] text-white"
                    : "bg-white/60 text-slate-600 hover:bg-white/80",
                ].join(" ")}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
              >
                {c}
              </motion.button>
            );
          })}
        </div>

        {/* Masonry */}
        <div className="mt-5 columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5">
          {filtered.map((a, idx) => {
            const isFirstFeatured = idx === 0 && a.featured;

            return (
              <motion.article
                key={a.id}
                className={[
                  "mb-4 sm:mb-5 break-inside-avoid overflow-hidden rounded-2xl",
                  "bg-white/80 backdrop-blur-sm ring-1 ring-black/5",
                  "shadow-[0_10px_30px_rgba(0,0,0,0.08)]",
                  isFirstFeatured ? "lg:mb-5" : "",
                ].join(" ")}
                initial={{ opacity: 0, y: 16, scale: 0.99 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
              >
                <div className={isFirstFeatured ? "aspect-[16/7]" : "aspect-[16/9]"}>
                  <motion.img
                    src={a.img}
                    alt={a.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  />
                </div>

                <div className={isFirstFeatured ? "p-5" : "p-4"}>
                  <span
                    className={[
                      "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium",
                      a.category === "Health"
                        ? "bg-amber-100 text-amber-700"
                        : a.category === "Nutrition"
                        ? "bg-emerald-100 text-emerald-700"
                        : a.category === "Training"
                        ? "bg-sky-100 text-sky-700"
                        : a.category === "Grooming"
                        ? "bg-purple-100 text-purple-700"
                        : a.category === "Senior Pets"
                        ? "bg-slate-200 text-slate-700"
                        : "bg-slate-200 text-slate-700",
                    ].join(" ")}
                  >
                    {a.category}
                  </span>

                  <h3
                    className={[
                      "mt-3 font-semibold text-slate-800 leading-snug",
                      isFirstFeatured ? "text-xl sm:text-2xl" : "text-base sm:text-lg",
                    ].join(" ")}
                  >
                    {a.title}
                  </h3>

                  <p
                    className={[
                      "mt-2 text-sm text-slate-600 leading-relaxed",
                      isFirstFeatured ? "" : "line-clamp-2",
                    ].join(" ")}
                  >
                    {a.desc}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <motion.button
                      className="inline-flex items-center gap-2 rounded-full bg-[#589D92] px-4 py-2 text-sm font-medium text-white shadow-sm hover:opacity-95 active:opacity-90"
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 420, damping: 24 }}
                    >
                      {a.cta} <span aria-hidden>›</span>
                    </motion.button>

                    {a.read && (
                      <span className="text-xs text-slate-500">{a.read}</span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <motion.div
            className="mt-8 rounded-2xl bg-white/70 ring-1 ring-black/10 p-8 text-center text-slate-600"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            No articles found for this category.
          </motion.div>
        )}
      </div>
    </motion.div>
  </div>
</section>
  )
}
