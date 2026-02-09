"use client";

import Link from "next/link";

type FooterLink = {
  label: string;
  href: string;
};

export default function Footer() {
  const links: FooterLink[] = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ];

  return (
    <footer className="bg-white dark:bg-background-dark border-t border-[#f0f2f4] dark:border-gray-800 py-12 px-8 md:px-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Links */}
        <div className="flex flex-wrap gap-8 text-[#646f87] dark:text-gray-500 text-sm font-medium">
          {links.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : "_self"}
              className="hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-[#646f87] dark:text-gray-500 text-sm font-normal text-center md:text-right">
          © {new Date().getFullYear()} Minimalist Interior Design Studio. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
