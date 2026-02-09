"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/section/navigation";
import { useState } from "react";

function SkeletonImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <div className="skeleton" />}

      <img
    src={src}
    alt={alt}
    loading="lazy"
    onLoad={() => setLoaded(true)}
    className={`
      w-full h-full object-cover
      transition-all duration-700
      grayscale group-hover:grayscale-0 group-hover:scale-105
      ${loaded ? "opacity-100" : "opacity-0"}
    `}
  />
    </>
  );
}

export default function AboutPage() {
  return (
    <>
        <Navbar />
      {/* ================= HERO / STORY ================= */}
      <main className="mx-auto w-full max-w-[1280px] px-6 md:px-20 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl group"
          >

            <SkeletonImage
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAv2rs89VGrteEvjAU_R9LjsgvSZaKoa7u0xF0OxcEAIBD_3bdEbPnej-Q5ZdBs4Ad6NzB2yhT6UADZETQAhOgcDZaLp11STM74N1SRqd48j-dXFJgQCxrpjEv1vPJvKtt_2ojrvawRNP1J1kOjUY6SQ9ufvMe0NQKSnUT6OJUfzfq5ipyRlblZ4T0aT8fxWkAVkY1Bm-gKfBWGo08wFyZqWTH6Q2FHDXuXzDqGgVgOkMetO5GMdw09f5O5-MvbIOPIBF2eooUQ5yA"
                alt="Studio Interior"
            />
            <div className="absolute inset-0 ring-1 ring-black/10 rounded-2xl" />
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-10 pt-4"
          >
            <div className="flex flex-col gap-6">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
                Est. 2014
              </span>

              <h1 className="text-5xl lg:text-7xl leading-[1.1] font-black tracking-tight text-gray-900 dark:text-white">
                Crafting spaces that{" "}
                <span className="italic font-light">resonate</span>.
              </h1>

              <div className="flex flex-col gap-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  At Studio Editorial, we believe an interior is more than
                  furniture. It’s a canvas for human experience.
                </p>
                <p>
                  We collaborate with visionaries to strip away the unnecessary,
                  leaving only what is essential, timeless, and beautiful.
                </p>
              </div>
            </div>

            {/* VISION & MISSION */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-gray-200 dark:border-gray-800">
              <InfoCard
                title="Our Vision"
                desc="Redefine modern living through architectural excellence and sustainable timeless design."
              />
              <InfoCard
                title="Our Mission"
                desc="Transform surroundings into personal sanctuaries that inspire focus and peace."
              />
            </div>
          </motion.div>
        </div>
      </main>

      {/* ================= STATS ================= */}
      <section className="w-full bg-gray-100 dark:bg-gray-900 py-16">
        <div className="mx-auto max-w-[1280px] px-6 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <Stat number="10+" label="Years Experience" />
          <Stat number="250+" label="Completed Projects" />
          <Stat number="150+" label="Happy Clients" />
        </div>
      </section>

      {/* ================= CLIENTS ================= */}
      <section className="mx-auto w-full max-w-[1280px] px-6 md:px-20 py-24">
        <div className="flex flex-col gap-12 text-center">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-gray-400">
              Trusted Partnerships
            </h4>
            <p className="text-lg text-gray-700 dark:text-gray-300 mt-2">
              Notable Clients
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 opacity-60">
            {["LUMIERE", "ARCHI.", "SPACE", "Metropolis", "VOGUE"].map(
              (item, i) => (
                <div
                  key={i}
                  className="h-12 flex items-center justify-center rounded-lg bg-gray-200 dark:bg-white/5 hover:opacity-100 transition"
                >
                  <span className="text-gray-500 font-semibold">{item}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
}

/* ================= COMPONENTS ================= */

function InfoCard({ title, desc }: any) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-bold text-sm uppercase tracking-widest text-primary">
        {title}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
        {desc}
      </p>
    </div>
  );
}

function Stat({ number, label }: any) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-5xl font-extralight tracking-tight text-gray-900 dark:text-white">
        {number}
      </span>
      <span className="text-xs uppercase tracking-widest text-gray-400 font-bold">
        {label}
      </span>
    </div>
  );
}
