"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/section/navigation";
import { useRouter } from "next/navigation";
import { projects } from "@/data/portofolio";

const categories = ["All Projects", "Rumah", "Kantor", "Cafe", "Renovasi"];

function ProjectCard({ p, i, setPreview }: any) {
  const [loaded, setLoaded] = useState(false);

  const router = useRouter();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ delay: i * 0.05 }}
      onClick={() => router.push(`/portofolio/${p.slug}`)}
      className="group break-inside-avoid cursor-pointer perspective"
    >
      <motion.div
        whileHover={{ rotateX: 4, rotateY: -4, scale: 1.03 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl duration-500 bg-black"
      >
        {/* SKELETON */}
        {!loaded && <div className="skeleton rounded-2xl" />}

        {/* IMAGE */}
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`
            w-full object-cover transition-all duration-700
            group-hover:scale-110
            ${loaded ? "opacity-100" : "opacity-0"}
          `}
        />

        {/* GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition" />

        {/* TEXT */}
        <div className="absolute bottom-0 p-6
            opacity-100 translate-y-0
            md:opacity-0 md:translate-y-6
            md:group-hover:opacity-100 md:group-hover:translate-y-0
            transition-all duration-500">
            <p className="text-xs text-white/60 uppercase tracking-widest mb-2">
                {p.category}
            </p>
            <h3 className="text-white text-xl font-bold">
                {p.title}
            </h3>
            </div>
        </motion.div>
        </motion.div>
    );
}


export default function PortfolioPage() {
  const [active, setActive] = useState("All Projects");
  const [preview, setPreview] = useState<string | null>(null);

  const filtered =
    active === "All Projects"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <>
        <Navbar />
    
        <main className="max-w-7xl mx-auto px-6 py-20">

        {/* ================= HERO ================= */}
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mb-16"
        >
            <h1 className="text-5xl font-black tracking-tight mb-5">
            Curated Spaces for <br /> Contemporary Living
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            Explore our portfolio of bespoke interior designs where luxury meets functionality. Every project is a unique story told through textures, lighting, and spatial harmony. 
            </p>
        </motion.div>

        {/* ================= PREMIUM FILTER ================= */}
        <div className="mb-14 backdrop-blur-xl bg-white/60 dark:bg-black/40 border border-white/20 rounded-2xl px-6 py-4 shadow-lg flex gap-8 overflow-x-auto">
            {categories.map((cat) => (
            <button
                key={cat}
                onClick={() => setActive(cat)}
                className="relative text-sm font-medium px-3 py-2"
            >
                {active === cat && (
                <motion.span
                    layoutId="pill"
                    className="absolute inset-0 bg-primary rounded-xl -z-10"
                    transition={{ type: "spring", bounce: 0.25 }}
                />
                )}

                <span className={active === cat ? "text-white" : "text-slate-600"}>
                {cat}
                </span>
            </button>
            ))}
        </div>

        {/* ================= PREMIUM GRID ================= */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">

            <AnimatePresence>
            {filtered.map((p, i) => (
  <ProjectCard key={p.title} p={p} i={i} setPreview={setPreview} />
))}
            </AnimatePresence>
        </motion.div>

        {/* ================= LIGHTBOX ================= */}
        <AnimatePresence>
            {preview && (
            <motion.div
                onClick={() => setPreview(null)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-center justify-center p-6"
            >
                <motion.img
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                src={preview}
                className="max-h-[90vh] rounded-xl shadow-2xl"
                />
            </motion.div>
            )}
        </AnimatePresence>
        </main>
    </>
  );
}
