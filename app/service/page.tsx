"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/section/navigation";

const services = [
  {
    icon: "architecture",
    title: "Interior Design Concept",
    desc: "Bespoke spatial planning and high-level aesthetic direction tailored to your unique lifestyle and architecture.",
  },
  {
    icon: "view_in_ar",
    title: "3D Rendering",
    desc: "Photorealistic architectural visualizations that allow you to experience your future space before construction begins.",
  },
  {
    icon: "foundation",
    title: "Renovasi & Build",
    desc: "Comprehensive project management from demolition to the final finishing and installation.",
  },
  {
    icon: "chair_alt",
    title: "Custom Furniture",
    desc: "Exclusively designed and handcrafted furniture pieces made to perfectly fit your home’s dimensions and style.",
  },
  {
    icon: "video_chat",
    title: "Konsultasi Online",
    desc: "Professional design advice, color palette curation, and digital mood-boarding from anywhere in the world.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 flex flex-col items-center py-20 px-6 lg:px-20 max-w-[1440px] mx-auto">

        {/* ================= HERO ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full text-center max-w-3xl mb-20"
        >
          

          <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-charcoal dark:text-white">
            Premium Interior Solutions
          </h1>

          <p className="text-charcoal/60 dark:text-gray-400 text-lg font-light leading-relaxed">
            Transforming spaces with a sophisticated blend of aesthetic
            direction, functional planning, and meticulous craftsmanship.
          </p>
        </motion.div>

        {/* ================= GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">

          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group flex flex-col justify-between p-10 bg-white dark:bg-slate-900 border border-black/5 dark:border-white/10 rounded-2xl shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500"
            >
              <div className="flex flex-col gap-6">
                {/* icon */}
                <div className="size-14 flex items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined !text-3xl">
                    {s.icon}
                  </span>
                </div>

                {/* text */}
                <div>
                  <h3 className="text-lg font-bold mb-3 text-charcoal dark:text-white">
                    {s.title}
                  </h3>
                  <p className="text-sm text-charcoal/60 dark:text-gray-400 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* ================= CTA ================= */}
        <div className="mt-28 py-12 px-10 border border-dashed border-black/20 dark:border-white/20 rounded-2xl w-full flex flex-col md:flex-row items-center justify-between gap-8 backdrop-blur-sm">
          <div>
            <h2 className="text-2xl font-serif mb-2">
              Have a unique project in mind?
            </h2>
            <p className="text-charcoal/50 dark:text-gray-400">
              Let's discuss how we can bring your vision to life.
            </p>
          </div>

          <Link
            href="/contact"
            className="min-w-[200px] h-14 flex items-center justify-center rounded-xl bg-primary text-white dark:bg-white dark:text-black font-bold hover:scale-105 transition"
          >
            Request Quote
          </Link>
        </div>

      </main>
    </>
  );
}
