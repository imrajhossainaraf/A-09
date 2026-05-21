"use client";

import Link from "next/link";
import { ShieldCheckIcon } from "@heroicons/react/24/solid";

export default function Footer() {
  return (
    <footer className="border-t border-slate-300 dark:border-slate-700 py-14 px-6 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="space-y-4 md:col-span-2">
          <div className="flex items-center space-x-2">
            <ShieldCheckIcon className="w-8 h-8 text-blue-900 dark:text-blue-300" />
            <span className="text-xl font-bold text-slate-900 dark:text-slate-100 font-serif tracking-wider">
              Detective Branch
            </span>
          </div>
          <p className="text-sm max-w-sm leading-relaxed">
            Official professional profile of Sub-Inspector Imam Hossain,
            representing 23 years of public service and investigative commitment.
          </p>
          <div className="pt-2 text-xs text-slate-500 dark:text-slate-400">
            Service Period: 2003 - Present
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-widest font-mono">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/#about" className="hover:text-blue-800 dark:hover:text-blue-300 transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/#timeline" className="hover:text-blue-800 dark:hover:text-blue-300 transition-colors">
                Timeline
              </Link>
            </li>
            <li>
              <Link href="/#cases" className="hover:text-blue-800 dark:hover:text-blue-300 transition-colors">
                Case Highlights
              </Link>
            </li>
            <li>
              <Link href="/#contact" className="hover:text-blue-800 dark:hover:text-blue-300 transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-widest font-mono">
            Professional Details
          </h4>
          <div className="subtle-panel p-4 rounded-xl space-y-2 font-mono text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">OFFICER:</span>
              <span className="font-semibold">IMAM HOSSAIN</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">RANK:</span>
              <span className="text-blue-900 dark:text-blue-300 font-semibold">SUB-INSPECTOR</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">UNIT:</span>
              <span>DETECTIVE BRANCH</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">STATUS:</span>
              <span className="font-bold">ACTIVE SERVICE</span>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 italic">
            Information shown is for official professional portfolio presentation.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-slate-300 dark:border-slate-700 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 space-y-4 md:space-y-0">
        <div>
          <span>© 2026 Professional Portfolio. All rights reserved.</span>
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
            Terms of Service
          </a>
          <Link href="/login" className="hover:text-blue-800 dark:hover:text-blue-300 transition-colors flex items-center">
            <span>Officer Portal</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
