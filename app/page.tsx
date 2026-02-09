"use client";
import Link from "next/link";
import Navbar from "@/section/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const images = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAu3mM03nN07Ry5Td16LGu3yc_OOhUWgg2mq7KC74yYJHqBT_r-Co9yFZR3b0L22FDV0LGohlC3F4TAxDcTcU0UuMFSEh3_Xw4tbqRxC9E3DCj_g2TPu5NqEC46X8JAit8f3Mq6EZ0AgyttcQaouD_sMqz42EdEozukgcpbmWUBtf3o1PnVsegbslbO5XDXqeQpPOFm7lToehGT_5EbWUGWDj5EItag1roevmEFkvh1Fir4DYVRUnSUw01dGCnqLGW4xRULAClEMck",
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  ];
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [images.length]);

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = images[index];
    img.onload = () => setLoaded(true);
    setLoaded(false);
  }, [index]);
  return (
    <>
      <Navbar />
      <section className="group relative flex flex-col md:flex-row min-h-screen w-full overflow-hidden">
      {/* LEFT IMAGE */}
      <div
          className="
          w-full
          md:flex-[1]
          hover:flex-[1.4]
          h-[60vh] md:h-screen
          relative overflow-hidden
          transition-all duration-700 ease-in-out"
        >
          {/* Skeleton */}
          {!loaded && (
            <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 skeleton-shimmer" />
          )}

          {/* Slides */}
          {images.map((img, i) => (
            <div
              key={i}
              className={`
                absolute inset-0 bg-cover bg-center
                transition-all duration-1000
                ${i === index && loaded ? "opacity-100 scale-100" : "opacity-0 scale-105"}
              `}
              style={{ backgroundImage: `url(${img})` }}
            />
          ))}

          {/* overlay */}
          <div className="absolute inset-0 bg-black/5 pointer-events-none" />

          {/* dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all
                ${i === index ? "w-6 bg-primary" : "w-2.5 bg-white/60"}`}
              />
            ))}
          </div>
        </div>


      {/* RIGHT CONTENT */}
      <div className="
        w-full
        md:flex-[1]
        hover:flex-[1.4]
        flex flex-col justify-center
        px-8 md:px-24 py-16 md:py-0
        bg-white dark:bg-dark
        transition-all duration-700 ease-in-out"
      >
        <div className="max-w-xl">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-bold tracking-[0.2em] uppercase text-primary bg-primary/10 rounded-full ">
            Premium Studio
          </span>

          <h1 className="text-[#111317] dark:text-white text-6xl md:text-8xl font-black leading-[1.1] tracking-[-0.04em] mb-8">
            Elevated <br /> Living
          </h1>

          <p className="text-[#646f87] dark:text-gray-400 text-lg md:text-xl leading-relaxed mb-10 max-w-md">
            Crafting bespoke interiors that blend functionality with timeless
            minimalist aesthetics. Transform your space into a sanctuary.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/portofolio"
              className="flex items-center justify-center min-w-[160px] h-14 px-8 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 shadow-xl"
            >
              Lihat Portfolio
            </Link>

            <Link
              href="/contact"
              className="flex items-center justify-center min-w-[160px] h-14 px-8 border-2 border-gray-200 dark:border-gray-700 font-bold rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Konsultasi Gratis
            </Link>
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      {/* <div className="absolute bottom-10 left-1/2 md:left-[45%] -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-black/40 dark:text-white/40">
        <div className="w-[22px] h-[36px] border-2 border-black/20 dark:border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
        </div>
        <span>Scroll</span>
      </div> */}
    </section>
    </>

  );
}
