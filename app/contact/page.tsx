"use client";

import { motion } from "framer-motion";
import Navbar from "@/section/navigation";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: "Residential (House/Apartment)",
    budget: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form); // ganti nanti ke API / email
    alert("Message sent 🚀");
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen">

        {/* ================= HERO ================= */}
        <section className="max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl  text-charcoal dark:text-white mb-4"
          >
            Start Your Design Journey
          </motion.h2>

          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            Whether it's a home sanctuary or a commercial masterpiece, our team
            is ready to transform your vision into reality.
          </p>
        </section>

        {/* ================= GRID ================= */}
        <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 pb-24">

          {/* ================= FORM ================= */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-gray-900 p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800"
          >
            <h3 className="text-3xl  mb-2">Consultation Form</h3>
            <p className="text-sm text-gray-500 mb-8">
              Please fill out the details below and we will get back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* row 1 */}
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Nama Lengkap"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                />

                <Input
                  label="Nomor WhatsApp"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="0812 3456 7890"
                />
              </div>

              {/* row 2 */}
              <div className="grid md:grid-cols-2 gap-6">
                <Select
                  label="Tipe Proyek"
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                />

                <Input
                  label="Estimasi Budget"
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  placeholder="Rp 50.000.000"
                />
              </div>

              {/* textarea */}
              <div>
                <label className="label">Pesan / Deskripsi Proyek</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  className="input resize-none"
                  placeholder="Tell us about your space and requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white font-bold py-5 rounded-xl text-lg hover:shadow-xl hover:brightness-110 transition flex items-center justify-center gap-2"
              >
                Send Message
                <span className="material-symbols-outlined">send</span>
              </button>
            </form>
          </motion.div>

          {/* ================= INFO ================= */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-8"
          >
            <div className="bg-stone-100 dark:bg-gray-800/50 p-10 rounded-2xl border border-stone-200 dark:border-gray-700 h-full">

              <h3 className="text-3xl  mb-8">Info Kontak</h3>

              <InfoItem icon="location_on" title="Our Studio">
                Jl. Kemang Raya No. 45, Jakarta Selatan
              </InfoItem>

              <InfoItem icon="mail" title="Email Us">
                hello@studiointerior.com
              </InfoItem>

              <InfoItem icon="schedule" title="Operating Hours">
                Monday – Friday: 09:00 - 18:00
              </InfoItem>

              {/* WhatsApp */}
              <a
              
                href="https://wa.me/6281234567890"
                target="_blank"
                className="mt-10 flex items-center justify-between bg-primary text-white p-6 rounded-xl hover:shadow-xl transition group"
              >
                <span>Chat via WhatsApp</span>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition">
                  arrow_forward_ios
                </span>
              </a>
            </div>
          </motion.div>
        </section>

        {/* ================= MAP ================= */}
        <section className="w-full h-[450px] relative overflow-hidden rounded-xl">
            <iframe
                src="https://www.google.com/maps?q=-6.200000,106.816666&z=15&output=embed"
                className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition duration-700"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Premium floating pin */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="bg-primary text-white p-4 rounded-full shadow-2xl animate-bounce">
                <span className="material-symbols-outlined text-3xl">
                    location_on
                </span>
                </div>
            </div>
        </section>
        </main>
    </>
  );
}

/* ================= SMALL COMPONENTS ================= */

function Input({ label, ...props }: any) {
  return (
    <div className="flex flex-col gap-2">
      <label className="label">{label}</label>
      <input {...props} className="input" />
    </div>
  );
}

function Select({ label, ...props }: any) {
  return (
    <div className="flex flex-col gap-2">
      <label className="label">{label}</label>
      <select {...props} className="input">
        <option>Residential (House/Apartment)</option>
        <option>Commercial (Office/Shop)</option>
        <option>Renovation Only</option>
        <option>Consultation Only</option>
      </select>
    </div>
  );
}

function InfoItem({ icon, title, children }: any) {
  return (
    <div className="flex gap-4 mb-6">
      <span className="material-symbols-outlined text-primary">{icon}</span>
      <div>
        <h4 className="font-bold">{title}</h4>
        <p className="text-gray-500 text-sm">{children}</p>
      </div>
    </div>
  );
}
