"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ShieldCheckIcon, LockClosedIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

export default function Navbar({ toggleTheme, theme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 dark:bg-slate-950/90 backdrop-blur-xl border-b border-slate-300 dark:border-slate-700 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 group">
          <ShieldCheckIcon className="w-8 h-8 text-blue-900 dark:text-blue-300 transition-colors duration-300" />
          <div className="flex flex-col">
            <span className="text-lg font-bold text-slate-900 dark:text-slate-100 tracking-wider font-serif transition-colors duration-300">
              Sub-Inspector Imam Hossain
            </span>
            <span className="text-[10px] text-blue-900 dark:text-blue-300 font-sans tracking-widest uppercase font-semibold">
              Detective Branch • Dhaka
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          {[
            ["About", "about"],
            ["Timeline", "timeline"],
            ["Cases", "cases"],
            ["Awards", "awards"],
            ["Testimonials", "testimonials"],
            ["Contact", "contact"],
          ].map(([label, hash]) => (
            <Link
              key={hash}
              href={`/#${hash}`}
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-blue-900 dark:hover:text-blue-300 transition-colors duration-300"
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className="px-3 py-2 rounded-md border border-slate-300 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-200"
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
          <Link
            href="/login"
            className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-slate-100 text-sm font-semibold rounded-lg border border-blue-800 flex items-center space-x-1.5 transition-all duration-300"
          >
            <LockClosedIcon className="w-3.5 h-3.5" />
            <span>Officer Portal</span>
          </Link>
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-700 dark:text-slate-200 focus:outline-none p-1"
          >
            {mobileMenuOpen ? (
              <XMarkIcon className="w-7 h-7" />
            ) : (
              <Bars3Icon className="w-7 h-7" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-300 dark:border-slate-700 px-6 py-6 absolute top-full left-0 right-0 z-40 space-y-4">
          {[
            ["About", "about"],
            ["Timeline", "timeline"],
            ["Cases", "cases"],
            ["Awards", "awards"],
            ["Testimonials", "testimonials"],
            ["Contact", "contact"],
          ].map(([label, hash]) => (
            <Link
              key={hash}
              href={`/#${hash}`}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-slate-700 dark:text-slate-300 hover:text-blue-900 dark:hover:text-blue-300 py-1 transition-colors"
            >
              {label}
            </Link>
          ))}
          <div className="pt-4 border-t border-slate-300 dark:border-slate-700 flex flex-col space-y-3">
            <button
              onClick={() => {
                toggleTheme();
                setMobileMenuOpen(false);
              }}
              className="w-full text-center px-4 py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold rounded-lg"
            >
              Switch to {theme === "light" ? "Dark" : "Light"} Mode
            </button>
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-4 py-2.5 bg-blue-900 text-slate-100 text-sm font-semibold rounded-lg flex items-center justify-center space-x-1.5"
            >
              <LockClosedIcon className="w-3.5 h-3.5" />
              <span>Officer Portal</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
