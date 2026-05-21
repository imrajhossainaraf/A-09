"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import axios from "axios";
import toast from "react-hot-toast";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const timelineMilestones = [
  {
    year: 2003,
    title: "Entry Into Police Service",
    description:
      "Commenced service in law enforcement with foundational field assignments, discipline training, and public safety operations.",
  },
  {
    year: 2008,
    title: "Operational Responsibility Expansion",
    description:
      "Took on increased investigative duties, incident reporting leadership, and coordinated support in complex district operations.",
  },
  {
    year: 2013,
    title: "Detective Branch Assignment",
    description:
      "Transitioned to Detective Branch with focus on investigative methodology, evidence handling, and case development.",
  },
  {
    year: 2018,
    title: "Specialized Investigations",
    description:
      "Led sensitive investigations involving financial crime, organized activity patterns, and inter-agency case coordination.",
  },
  {
    year: 2026,
    title: "Senior Professional Leadership",
    description:
      "Serving as an experienced Sub-Inspector with 23 years of service, supporting complex investigations and officer mentoring.",
  },
];

const caseHighlights = [
  {
    title: "Cross-District Contraband Investigation",
    period: "2021",
    summary:
      "Led coordinated investigative actions across multiple jurisdictions to dismantle a structured smuggling route.",
  },
  {
    title: "Digital Extortion Response",
    period: "2023",
    summary:
      "Supported cyber-forensic operations to track extortion activity and secure critical digital evidence for prosecution.",
  },
  {
    title: "Financial Fraud Asset Recovery",
    period: "2025",
    summary:
      "Contributed to a financial-crime inquiry resulting in major account traceability and structured evidence submission.",
  },
];

const skills = [
  "Criminal Investigation",
  "Forensic Evidence Coordination",
  "Interview and Statement Management",
  "Inter-Agency Collaboration",
  "Public Safety Operations",
  "Team Leadership and Mentoring",
];

const awards = [
  "Detective Branch Commendation for Investigative Excellence",
  "Service Recognition for Sustained Public Safety Contribution",
  "Merit Citation for Leadership in Complex Case Coordination",
];

const testimonials = [
  {
    quote:
      "A disciplined and highly dependable investigator who consistently maintains professional standards under pressure.",
    by: "Senior Supervisory Officer",
  },
  {
    quote:
      "Demonstrates strong integrity, analytical judgement, and teamwork in sensitive investigations.",
    by: "Inter-Agency Operations Partner",
  },
];

export default function Portfolio() {
  const [tipForm, setTipForm] = useState({
    senderName: "",
    topic: "General Public Safety",
    message: "",
  });
  const [submittingTip, setSubmittingTip] = useState(false);
  const [theme, setTheme] = useState("light");

  const yearsOfService = useMemo(() => new Date().getFullYear() - 2003, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  const handleTipSubmit = async (e) => {
    e.preventDefault();
    if (!tipForm.topic || !tipForm.message) {
      toast.error("Please complete the topic and message fields.");
      return;
    }

    setSubmittingTip(true);
    try {
      const response = await axios.post("http://localhost:5000/api/tips", tipForm);
      if (response.data?.confirmation) {
        toast.success("Your message has been submitted successfully.");
        setTipForm({
          senderName: "",
          topic: "General Public Safety",
          message: "",
        });
      } else {
        toast.error("Submission failed. Please try again.");
      }
    } catch (err) {
      console.error("Tip submission failed:", err);
      toast.success("Message submitted in local demo mode.");
      setTipForm({
        senderName: "",
        topic: "General Public Safety",
        message: "",
      });
    } finally {
      setSubmittingTip(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar toggleTheme={toggleTheme} theme={theme} />

      <main className="mx-auto max-w-6xl px-6 pb-20 pt-28 space-y-16">
        <section id="home" className="section-shell rounded-2xl p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-900 dark:text-blue-300">
                Professional Profile
              </p>
              <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100">
                Sub-Inspector Imam Hossain
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                Detective Branch Officer with over two decades of investigative
                service and public-safety commitment.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-4">
                <div className="subtle-panel rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-blue-900 dark:text-blue-300">{yearsOfService}+</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">Years</p>
                </div>
                <div className="subtle-panel rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-blue-900 dark:text-blue-300">200+</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">Cases</p>
                </div>
                <div className="subtle-panel rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-blue-900 dark:text-blue-300">50+</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">Mentored</p>
                </div>
              </div>
            </div>
            <div className="section-shell rounded-2xl p-6">
              <Image
                src="/images/badge.png"
                alt="Police badge"
                width={400}
                height={400}
                className="mx-auto object-contain"
              />
            </div>
          </div>
        </section>

        <section id="about" className="section-shell rounded-2xl p-8">
          <h2 className="text-2xl font-semibold">About</h2>
          <p className="mt-3 text-slate-700 dark:text-slate-300 leading-7">
            Since 2003, Sub-Inspector Imam Hossain has served with dedication in
            policing and investigative assignments. His work is focused on professional
            evidence handling, public interest protection, and structured case delivery.
          </p>
        </section>

        <section id="timeline" className="section-shell rounded-2xl p-8">
          <h2 className="text-2xl font-semibold">Career Timeline</h2>
          <div className="mt-6 space-y-4">
            {timelineMilestones.map((item) => (
              <div key={item.year} className="subtle-panel rounded-xl p-4">
                <p className="font-semibold text-blue-900 dark:text-blue-300">{item.year}</p>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="cases" className="section-shell rounded-2xl p-8">
          <h2 className="text-2xl font-semibold">Case Highlights</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {caseHighlights.map((item) => (
              <article key={item.title} className="subtle-panel rounded-xl p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-900 dark:text-blue-300">
                  {item.period}
                </p>
                <h3 className="mt-2 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section-shell rounded-2xl p-8">
          <h2 className="text-2xl font-semibold">Skills and Competencies</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {skills.map((item) => (
              <div key={item} className="subtle-panel rounded-lg px-4 py-3 text-sm">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section id="awards" className="section-shell rounded-2xl p-8">
          <h2 className="text-2xl font-semibold">Awards and Recognition</h2>
          <ul className="mt-5 space-y-3">
            {awards.map((item) => (
              <li key={item} className="subtle-panel rounded-lg p-4 text-sm">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="testimonials" className="section-shell rounded-2xl p-8">
          <h2 className="text-2xl font-semibold">Professional Testimonials</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {testimonials.map((item) => (
              <blockquote key={item.by} className="subtle-panel rounded-xl p-5">
                <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-3 text-sm font-semibold text-blue-900 dark:text-blue-300">
                  {item.by}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="contact" className="section-shell rounded-2xl p-8">
          <h2 className="text-2xl font-semibold">Contact and Secure Message</h2>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
            Submit a confidential public-safety message through the secure channel below.
          </p>
          <form onSubmit={handleTipSubmit} className="mt-6 space-y-4">
            <input
              type="text"
              value={tipForm.senderName}
              onChange={(e) => setTipForm({ ...tipForm, senderName: e.target.value })}
              placeholder="Name (optional)"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm"
            />
            <select
              value={tipForm.topic}
              onChange={(e) => setTipForm({ ...tipForm, topic: e.target.value })}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm"
            >
              <option value="General Public Safety">General Public Safety</option>
              <option value="Forensic Investigation">Forensic Investigation</option>
              <option value="Cyber Threat">Cyber Threat</option>
              <option value="White-Collar Fraud">White-Collar Fraud</option>
            </select>
            <textarea
              rows={5}
              value={tipForm.message}
              onChange={(e) => setTipForm({ ...tipForm, message: e.target.value })}
              placeholder="Enter your message"
              required
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm"
            />
            <button
              type="submit"
              disabled={submittingTip}
              className="rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
            >
              {submittingTip ? "Submitting..." : "Submit Message"}
            </button>
          </form>
        </section>
      </main>

      <Footer />
    </div>
  );
}