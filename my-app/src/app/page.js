"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PetCard from "@/components/PetCard";
import { motion } from "framer-motion";

export default function Home() {
  const [featuredPets, setFeaturedPets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/pets");
        setFeaturedPets(res.data.slice(0, 6));
      } catch (err) {
        console.error("Failed to fetch pets", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPets();
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="grow">
        <section className="relative overflow-hidden pb-24 pt-16">
          <div className="hero-blob hero-blob--pink" />
          <div className="hero-blob hero-blob--blue" />
          <div className="hero-blob hero-blob--yellow" />

          <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_0.9fr] items-center">
              <div className="space-y-8 text-slate-900 dark:text-white">
                <motion.span
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 via-fuchsia-400 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-500/20"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Paw-friendly pets, happy homes
                </motion.span>
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl"
                >
                  Find Your FurEver Friend
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="max-w-2xl text-lg text-slate-600 dark:text-slate-300"
                >
                  Browse adoptable pets, submit requests, and explore heartwarming success stories � all in one friendly pet adoption experience.
                </motion.p>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/pets"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-pink-500/20 transition hover:-translate-y-1"
                  >
                    Start Adopting
                  </Link>
                  <Link
                    href="/register"
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/90 px-8 py-4 text-base font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white"
                  >
                    Join the Pack
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    { title: "100+ pets", subtitle: "waiting for love" },
                    { title: "Fast approvals", subtitle: "easy adoption requests" },
                    { title: "Trusted owners", subtitle: "verified listings" },
                  ].map((item) => (
                    <div key={item.title} className="rounded-3xl border border-slate-200 bg-white/90 px-5 py-4 shadow-sm dark:border-slate-700 dark:bg-slate-950/70">
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">{item.title}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{item.subtitle}</p>
                    </div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
                className="relative overflow-hidden rounded-[40px] border border-white/60 bg-white/80 p-6 shadow-[0_35px_120px_rgba(99,102,241,0.14)] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-950/80"
              >
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,_rgba(251,207,232,0.4),_transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.25),_transparent_16%)]" />
                <div className="relative space-y-4">
                  <div className="flex items-center justify-between rounded-3xl bg-slate-900/95 p-4 text-white shadow-lg shadow-slate-900/10">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Paw Score</p>
                      <p className="mt-2 text-3xl font-bold">9.8/10</p>
                    </div>
                    <span className="text-lg font-semibold">Love</span>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { label: "Happy Tails", value: "72%" },
                      { label: "Trusted homes", value: "89%" },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-3xl bg-white/90 p-4 shadow-sm dark:bg-slate-900/90">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
                        <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{stat.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-3xl bg-gradient-to-r from-pink-400 to-violet-500 p-4 text-white shadow-lg shadow-pink-500/15">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em]">Featured friend</p>
                    <p className="mt-2 text-lg font-bold">Milo the playful pup</p>
                    <p className="mt-1 text-sm text-slate-100/80">Loves belly rubs, park walks, and pizza nights.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-slate-50 dark:bg-slate-950/60">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Featured Pets</h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300">Meet some of our lovely friends looking for their forever home.</p>
            </div>
            {loading ? (
              <div className="flex justify-center py-16">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-transparent border-t-pink-500" />
              </div>
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {featuredPets.map((pet, index) => (
                  <motion.div
                    key={pet._id}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                  >
                    <PetCard pet={pet} />
                  </motion.div>
                ))}
              </div>
            )}
            <div className="mt-12 text-center">
              <Link href="/pets" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition hover:text-pink-500 dark:text-white">
                Explore all adoptable pets
                <span>{'>'}</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white dark:bg-slate-900">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="space-y-6">
                <span className="inline-flex rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-700 dark:bg-pink-900/30 dark:text-pink-200">
                  Why adoption matters
                </span>
                <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Give a loving pet a second chance.</h2>
                <p className="text-lg text-slate-600 dark:text-slate-300">Adopting a pet is more than bringing home a companion. It�s joining a caring community, supporting rescue shelters, and changing a life.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    "Save a life",
                    "Support rescue shelters",
                    "Enjoy loyal companionship",
                    "Make your home brighter",
                  ].map((item) => (
                    <div key={item} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-300">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="rounded-[32px] bg-gradient-to-br from-pink-300/90 to-violet-300/70 p-6 text-white shadow-lg shadow-pink-300/20">
                    <p className="text-sm uppercase tracking-[0.18em]">Happy adoption</p>
                    <p className="mt-4 text-xl font-semibold">Beautiful journeys</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-slate-50 dark:bg-slate-950/60">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Pet Care Tips & Guides</h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300">Expert advice to help you provide the best care for your new furry family member</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: "🏠",
                  title: "Preparing Your Home",
                  tips: ["Create safe spaces and hiding areas", "Pet-proof your home for safety", "Set up feeding and sleeping areas", "Provide toys for enrichment"],
                },
                {
                  icon: "🥗",
                  title: "Nutrition & Feeding",
                  tips: ["Choose quality pet food appropriate for age", "Maintain consistent feeding schedules", "Provide fresh water at all times", "Consult vet about dietary needs"],
                },
                {
                  icon: "🏃",
                  title: "Exercise & Play",
                  tips: ["Daily walks and outdoor time", "Interactive play sessions", "Mental stimulation with puzzles", "Gradual exercise increase"],
                },
                {
                  icon: "💊",
                  title: "Health & Wellness",
                  tips: ["Regular veterinary check-ups", "Keep vaccinations current", "Dental care and hygiene", "Monitor for behavioral changes"],
                },
                {
                  icon: "🧠",
                  title: "Training & Bonding",
                  tips: ["Positive reinforcement methods", "Patience and consistency", "Establish routines and rules", "Spend quality time together"],
                },
                {
                  icon: "🛁",
                  title: "Grooming & Hygiene",
                  tips: ["Regular brushing and bathing", "Nail trimming care", "Ear and eye cleaning", "Professional grooming if needed"],
                },
              ].map((section, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-lg dark:border-slate-700 dark:bg-slate-900/80"
                >
                  <div className="text-4xl mb-4">{section.icon}</div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{section.title}</h3>
                  <ul className="space-y-2">
                    {section.tips.map((tip, tipIdx) => (
                      <li key={tipIdx} className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                        <span className="mt-1 inline-block h-2 w-2 rounded-full bg-pink-500 flex-shrink-0" />
                        <span className="text-sm">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-white dark:bg-slate-900">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">How the Adoption Process Works</h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300">Simple, transparent steps to find your perfect companion</p>
            </div>
            <div className="grid gap-8 md:grid-cols-4">
              {[
                {
                  number: "1",
                  title: "Browse & Search",
                  description: "Explore our extensive collection of adoptable pets. Use filters to find the perfect match for your lifestyle.",
                },
                {
                  number: "2",
                  title: "View Details",
                  description: "Learn everything about your potential new friend - breed, age, personality, health status, and more.",
                },
                {
                  number: "3",
                  title: "Submit Request",
                  description: "Fill out our quick adoption form with your details and preferred pickup date for the pet.",
                },
                {
                  number: "4",
                  title: "Get Approved",
                  description: "Pet owners review your request and approve it. Track your request status in your dashboard.",
                },
              ].map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className="relative"
                >
                  <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-950/80 text-center h-full">
                    <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-gradient-to-br from-pink-400 to-violet-500 text-white font-bold text-lg mb-4">
                      {step.number}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
                  </div>
                  {idx < 3 && (
                    <div className="hidden md:flex absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <div className="text-slate-300 dark:text-slate-600 text-2xl">→</div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-pink-50 to-violet-50 dark:from-slate-900 dark:to-slate-950">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Adopter Success Stories</h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300">Heartwarming tales from families who found their perfect pet match</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  name: "Sarah & Max",
                  story: "After years of wanting a dog, Sarah found Max through PetAdopt. Now they're inseparable adventure buddies exploring hiking trails every weekend!",
                  pet: "Golden Retriever",
                  rating: 5,
                },
                {
                  name: "James & Whiskers",
                  story: "James adopted Whiskers as a lonely senior cat. Within weeks, Whiskers brought so much joy and comfort to his home.",
                  pet: "Tabby Cat",
                  rating: 5,
                },
                {
                  name: "Emma's Family",
                  story: "Emma and her two kids adopted siblings Buddy and Molly. It was the best decision for their family. Pure joy every day!",
                  pet: "Rabbit Pair",
                  rating: 5,
                },
              ].map((testimonial, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-lg dark:border-slate-700 dark:bg-slate-900/80"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="text-lg">⭐</span>
                    ))}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 mb-4 italic">"{testimonial.story}"</p>
                  <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                    <p className="font-bold text-slate-900 dark:text-white">{testimonial.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Adopted: {testimonial.pet}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
