"use client";

import { useParams } from "next/navigation";
import { projects } from "@/data/portofolio";
import BeforeAfter from "@/section/beforeafter";
import Navbar from "@/section/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

export default function PortfolioDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  
  
  if (!project) return <div className="p-20">Project not found</div>;
  const related = projects
  .filter((p) => p.category === project.category && p.slug !== project.slug)
  .slice(0, 3);

  return (
    <>
      <Navbar />

      <main className="flex-1">

        {/* ================= HERO ================= */}
        <section className="h-[70vh] relative overflow-hidden">

          {/* image zoom animation */}
          <motion.img
            src={project.image}
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60" />

          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="absolute bottom-20 left-20 text-white"
          >
            <p className="uppercase text-xs tracking-widest opacity-70">
              {project.category}
            </p>
            <h1 className="text-6xl font-black">{project.title}</h1>
            <p className="opacity-80 mt-2">{project.location}</p>
          </motion.div>
        </section>

        {/* ================= CONTENT ================= */}
        <section className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-16">

          {/* left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-7 flex flex-col gap-6"
          >
            <h2 className="text-2xl md:text-3xl font-bold">
              Konsep Desain
            </h2>

            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              {project.description}
            </p>
          </motion.div>

          {/* right info card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5"
          >
            <div className="bg-white dark:bg-gray-900 border border-[#dcdfe5] dark:border-gray-800 rounded-xl p-8 shadow-sm space-y-8">

              <h3 className="text-xl font-bold">
                Detail Proyek
              </h3>

              <Info label="Luas Area" value={project.area} />
              <Info label="Timeline" value={project.timeline} />
              <Info label="Kategori" value={project.category} />
            </div>
          </motion.div>
        </section>

        {/* ================= BEFORE AFTER ================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <BeforeAfter
            before={project.beforeImage}
            after={project.afterImage}
          />
        </motion.div>

        {/* ================= GALLERY ================= */}
        <section className="py-20 max-w-[1200px] mx-auto px-6 md:px-10">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <h2 className="text-3xl font-bold mb-2">Galeri Proyek</h2>
              <p className="text-gray-500">
                Eksplorasi setiap sudut dari mahakarya interior kami.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.08
                }
              }
            }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
          >
            {project.gallery.map((img, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  show: { opacity: 1, scale: 1 }
                }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="aspect-square rounded-lg overflow-hidden cursor-pointer"
              >
                <img
                  src={img}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ================= RELATED PROJECTS ================= */}
{related.length > 0 && (
  <section className="py-24 bg-neutral-50 dark:bg-white/5">

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="max-w-[1200px] mx-auto px-6 md:px-10 mb-14 text-center"
    >
      <h2 className="text-3xl font-bold mb-2">
        Related Projects
      </h2>
      <p className="text-gray-500 text-sm">
        Proyek lain dengan pendekatan desain serupa.
      </p>
    </motion.div>


    {/* cards */}
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.1 } }
      }}
      className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-8"
    >
      {related.map((item) => (
        <motion.div
          key={item.slug}
          variants={{
            hidden: { opacity: 0, y: 40 },
            show: { opacity: 1, y: 0 }
          }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href={`/portofolio/${item.slug}`}
            className="block group"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4">
              <img
                src={item.image}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <p className="text-[10px] uppercase tracking-widest text-primary mb-2">
              {item.category}
            </p>

            <h4 className="font-bold text-lg group-hover:text-primary transition">
              {item.title}
            </h4>

            <p className="text-sm text-gray-400 mt-1">
              {item.location}
            </p>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  </section>
)}


      </main>
    </>
  );
}

function Info({ label, value }: any) {
  return (
    <div>
      <p className="text-gray-400 text-xs uppercase">{label}</p>
      <p className="font-bold text-lg">{value}</p>
    </div>
  );
}
