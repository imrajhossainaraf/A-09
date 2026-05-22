"use client";

import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PetCard from "@/components/PetCard";

export default function AllPets() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [species, setSpecies] = useState("");

  const fetchPets = useCallback(async () => {
    setLoading(true);
    try {
      let url = "http://localhost:5000/api/pets?";
      if (search) url += `search=${encodeURIComponent(search)}&`;
      if (species) url += `species=${encodeURIComponent(species)}`;

      const res = await axios.get(url);
      setPets(res.data);
    } catch (err) {
      console.error("Failed to fetch pets", err);
    } finally {
      setLoading(false);
    }
  }, [search, species]);

  useEffect(() => {
    setTimeout(() => {
      fetchPets();
    }, 0);
  }, [fetchPets]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPets();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="grow bg-[radial-gradient(circle_at_top_left,_rgba(251,207,232,0.18),_transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(96,165,250,0.16),_transparent_18%)] py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 rounded-[40px] border border-slate-200 bg-white/90 p-10 shadow-[0_30px_90px_rgba(99,102,241,0.08)] dark:border-slate-800 dark:bg-slate-950/80">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl">Explore All Pets</h1>
                <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">Find the perfect companion with expressive search and helpful filters built for playful pet lovers.</p>
              </div>
              <div className="rounded-[32px] bg-gradient-to-br from-pink-400 via-fuchsia-400 to-violet-500 p-6 text-white shadow-lg shadow-pink-500/20">
                <p className="text-sm uppercase tracking-[0.2em]">Adopt joy</p>
                <p className="mt-4 text-3xl font-bold">Meet your next best friend today.</p>
              </div>
            </div>
          </div>

          <div className="mb-10 rounded-[36px] border border-slate-200 bg-slate-50/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/80">
            <form onSubmit={handleSearch} className="grid gap-4 lg:grid-cols-[1.75fr_1fr_0.9fr] items-end">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Search by name</label>
                <input
                  type="text"
                  placeholder="Bella, Milo, Pumpkin..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Filter by species</label>
                <select
                  value={species}
                  onChange={(e) => setSpecies(e.target.value)}
                  className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <option value="">All Pets</option>
                  <option value="Dog">Dogs</option>
                  <option value="Cat">Cats</option>
                  <option value="Bird">Birds</option>
                  <option value="Rabbit">Rabbits</option>
                  <option value="Other">Others</option>
                </select>
              </div>
              <button
                type="submit"
                className="rounded-3xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-500 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 transition hover:-translate-y-0.5"
              >
                Search pets
              </button>
            </form>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-transparent border-t-fuchsia-500" />
            </div>
          ) : pets.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {pets.map((pet) => (
                <PetCard key={pet._id} pet={pet} />
              ))}
            </div>
          ) : (
            <div className="rounded-[36px] border border-dashed border-slate-300 bg-white/80 p-16 text-center text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300">
              <p className="text-xl font-semibold">No pets found yet.</p>
              <p className="mt-3">Try updating your search or filtering by another species.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
