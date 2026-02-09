"use client";

import { useState } from "react";

export default function BeforeAfter({ before, after }: any) {
  const [pos, setPos] = useState(50);

   if (!before || !after) return null;

  return (
    <section className="bg-white dark:bg-gray-900 py-24">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">

        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
            Transformasi Ruang
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            Geser slider untuk melihat perbandingan sebelum & sesudah renovasi.
          </p>
        </div>

        {/* CONTAINER */}
        <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl">

          {/* SKELETON */}
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />

          {/* AFTER (background) */}
            <img
                src={after}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* BEFORE (clipped by width) */}
            <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                    clipPath: `inset(0 ${100 - pos}% 0 0)`
                }}
            >
                <img
                src={before}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
                />
          </div>

          {/* HANDLE LINE */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-white z-20 pointer-events-none"
            style={{ left: `${pos}%` }}
          >
            <div className="absolute -translate-x-1/2 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center">
              <span className="text-black font-bold">↔</span>
            </div>
          </div>

          {/* RANGE (interaction layer) */}
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
          />

          {/* LABELS */}
          <div className="absolute bottom-6 left-6 text-white text-xs font-bold tracking-widest bg-black/30 px-3 py-1 rounded z-20">
            Before
          </div>
          <div className="absolute bottom-6 right-6 text-white text-xs font-bold tracking-widest bg-black/30 px-3 py-1 rounded z-20">
            After
          </div>
        </div>
      </div>
    </section>
  );
}
