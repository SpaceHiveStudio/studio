"use client";

import { useState } from "react";
import Link from "next/link";

type MenuItem = {
  label: string;
  href: string;
  type?: "link" | "button";
};


export default function Navbar() {
    const [open, setOpen] = useState(false);

    const menus: MenuItem[] = [
        { label: "Home", href: "/" },
        { label: "Portofolio", href: "/portofolio" },
        { label: "About", href: "/about" },
        { label: "Services", href: "/service" },
        { label: "Article", href: "/article" },
    ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-20 py-6 bg-transparent backdrop-blur-md">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="size-8 text-primary">
          <svg fill="none" viewBox="0 0 48 48">
            <path
              d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <span className="text-lg font-extrabold tracking-tight uppercase">
          SpaceHive
        </span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-10">
        {menus.map((item) =>
          item.type === "button" ? (
            <Link key={item.label} href={item.href} className="navbar-button">
              {item.label}
            </Link>
          ) : (
            <Link key={item.label} href={item.href} className="navbar-link">
              {item.label}
            </Link>
          )
        )}

        {/* <button className="ml-4 rounded-lg h-10 px-6 bg-primary text-white text-sm font-bold hover:bg-primary/90 shadow-lg">
          <Link key="contact" href="/contact" className="navbar-link">
              Contact Us
            </Link>
        </button> */}
        <Link
              key="contact"
              href="/contact"
              className="ml-4 rounded-lg h-10 px-6 bg-primary text-white text-sm font-bold hover:bg-primary/90 shadow-lg flex items-center justify-center"
            >
              Lihat Portfolio
        </Link>
      </div>

      {/* Mobile Button */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-2xl"
      >
        ☰
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg flex flex-col items-center gap-6 py-6 md:hidden">
          {menus.map((item) =>
          item.type === "button" ? (
            <Link key={item.label} href={item.href} className="navbar-button">
              {item.label}
            </Link>
          ) : (
            <Link key={item.label} href={item.href} className="navbar-link">
              {item.label}
            </Link>
          )
        )}
          <button className="rounded-lg h-10 px-6 bg-primary text-white">
             <Link key="contact" href="/contact" className="navbar-link">
              Contact Us
            </Link>
          </button>
        </div>
      )}
    </nav>
  );
}
