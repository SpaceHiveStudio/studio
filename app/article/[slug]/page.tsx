"use client";

import { useParams, useRouter } from "next/navigation";
import { articles } from "@/data/articles";
import Navbar from "@/section/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ArticleDetailPage() {
  const router = useRouter();

  const { slug } = useParams();

  const article = articles.find((a) => a.slug === slug);

  if (!article) return <div className="p-20">Article not found</div>;

  const related = articles
    .filter((a) => a.category === article.category && a.slug !== article.slug)
    .slice(0, 3);

  return (
    <>
      <Navbar />

      <main className="flex-1">

        {/* ================= HERO ================= */}
        <section className="h-[70vh] relative overflow-hidden">

          {/* zoom image */}
          <motion.img
            src={article.image}
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60" />

          {/* text reveal */}
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="absolute bottom-20 left-20 text-white max-w-3xl"
          >
            <p className="uppercase text-xs tracking-widest opacity-70 mb-3">
              {article.category}
            </p>

            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              {article.title}
            </h1>

            <p className="opacity-80 mt-3 text-sm">
              {article.date}
            </p>
          </motion.div>
        </section>



        {/* ================= ARTICLE BODY ================= */}
        <section className="max-w-[720px] mx-auto px-6 py-24">

          <motion.article
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="
    prose
  prose-neutral
  prose-lg
  mx-auto
  leading-relaxed

  prose-img:w-auto
  prose-img:max-w-xl
  prose-img:mx-auto
  prose-img:rounded-xl
  prose-img:shadow-md

  prose-figure:my-10

  dark:prose-invert"
  >
    {article.content ? (
      <div dangerouslySetInnerHTML={{ __html: article.content }} />
    ) : (
      <p>{article.excerpt}</p>
    )}
  </motion.article>



          {/* back */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-20 pt-10 border-t border-gray-200 dark:border-gray-800"
          >
            <button
              onClick={() => router.back()}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              ← Back to Article
            </button>
          </motion.div>
        </section>



        {/* ================= RELATED ================= */}
        {related.length > 0 && (
          <section className="py-24 bg-neutral-50 dark:bg-white/5">

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="max-w-[1200px] mx-auto px-6 md:px-10 mb-14 text-center"
            >
              <h2 className="text-3xl font-bold">
                Related Articles
              </h2>
            </motion.div>



            {/* stagger cards */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                show: {
                  transition: { staggerChildren: 0.1 }
                }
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
                    href={`/article/${item.slug}`}
                    className="block group"
                  >
                    <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4">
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

                    <p className="text-xs text-gray-400 mt-2">
                      {item.date}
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
