"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/section/navigation";
import { useRouter } from "next/navigation";
import { articles } from "@/data/articles";

const categories = [
  "All Posts",
  "Design Tips",
  "Trends",
  "Education",
  "Sustainability",
];



/* ================= CARD ================= */
function ArticleCard({ post, i }: any) {
  const [loaded, setLoaded] = useState(false);
  const router = useRouter();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ delay: i * 0.05 }}
      onClick={() => router.push(`/article/${post.slug}`)}
      className="group break-inside-avoid cursor-pointer perspective"
    >
      <motion.div
        whileHover={{ rotateX: 4, rotateY: -4, scale: 1.03 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl duration-500 bg-black"
      >
        {/* skeleton */}
        {!loaded && <div className="skeleton rounded-2xl" />}

        {/* image */}
        <img
          src={post.image}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`
            w-full object-cover transition-all duration-700
            group-hover:scale-110
            ${loaded ? "opacity-100" : "opacity-0"}
          `}
        />

        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition" />

        {/* text */}
        <div
          className="
          absolute bottom-0 p-6 text-white
          opacity-100 translate-y-0
        "
        >
          <p className="text-xs uppercase tracking-widest text-white/60 mb-2">
            {post.category}
          </p>

          <h3 className="text-lg font-bold leading-tight mb-2">
            {post.title}
          </h3>

          <p className="text-xs text-white/70 line-clamp-2">
            {post.excerpt}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}



/* ================= PAGE ================= */
export default function ArticlePage() {
  const [active, setActive] = useState("All Posts");

  const filtered =
    active === "All Posts"
      ? articles
      : articles.filter((a) => a.category === active);

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-20">

        {/* ================= HERO TEXT ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mb-16"
        >
          <h1 className="text-5xl font-black tracking-tight mb-5">
            Journal & Insights
          </h1>

          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            Stories, ideas, and perspectives on architecture, interiors,
            and timeless design crafted by our studio.
          </p>
        </motion.div>



        {/* ================= PREMIUM FILTER BAR ================= */}
        <div className="mb-14 backdrop-blur-xl bg-white/60 dark:bg-black/40 border border-white/20 rounded-2xl px-6 py-4 shadow-lg flex gap-8 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="relative text-sm font-medium px-3 py-2 whitespace-nowrap"
            >
              {active === cat && (
                <motion.span
                  layoutId="pill"
                  className="absolute inset-0 bg-primary rounded-xl -z-10"
                  transition={{ type: "spring", bounce: 0.25 }}
                />
              )}

              <span
                className={
                  active === cat
                    ? "text-white"
                    : "text-slate-600 dark:text-slate-300"
                }
              >
                {cat}
              </span>
            </button>
          ))}
        </div>



        {/* ================= MASONRY GRID ================= */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filtered.map((post, i) => (
              <ArticleCard key={post.slug} post={post} i={i} />
            ))}
          </AnimatePresence>
        </motion.div>

      </main>
    </>
  );
}
