"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function PetDetails() {
  const { id } = useParams();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({ pickupDate: "", message: "" });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/pets/${id}`);
        setPet(res.data);
      } catch (err) {
        toast.error("Failed to fetch pet details");
        router.push("/pets");
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchPet();
    }
  }, [id, user, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (user.email === pet.ownerEmail) {
      return toast.error("You cannot adopt your own pet!");
    }
    setSubmitting(true);
    try {
      await axios.post("http://localhost:5000/api/requests", {
        petId: pet._id,
        petName: pet.petName,
        ownerEmail: pet.ownerEmail,
        pickupDate: formData.pickupDate,
        message: formData.message,
      });
      toast.success("Adoption request submitted successfully!");
      router.push("/dashboard/my-requests");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit request");
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="grow flex items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(251,207,232,0.18),_transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(96,165,250,0.16),_transparent_18%)]">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-transparent border-t-pink-500" />
            <p className="text-slate-700 dark:text-slate-200">Loading pet details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!pet) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="grow bg-[radial-gradient(circle_at_top_left,_rgba(251,207,232,0.14),_transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(96,165,250,0.14),_transparent_18%)] py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 rounded-[40px] border border-slate-200 bg-white/90 p-8 shadow-[0_28px_120px_rgba(99,102,241,0.08)] dark:border-slate-800 dark:bg-slate-950/80">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">Pet profile</p>
                <h1 className="mt-4 text-5xl font-extrabold text-slate-900 dark:text-white">{pet.petName}</h1>
              </div>
              <div className="inline-flex items-center rounded-full bg-pink-100 px-4 py-3 text-sm font-semibold text-pink-700 shadow-sm dark:bg-pink-900/40 dark:text-pink-200">
                {pet.status} to adopt
              </div>
            </div>
          </div>

          <div className="grid gap-10 xl:grid-cols-[1.35fr_0.9fr]">
            <div className="space-y-8">
              <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-950/80">
                <img src={pet.imageURL} alt={pet.petName} className="h-[420px] w-full object-cover" />
              </div>

              <div className="rounded-[36px] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <h2 className="text-4xl font-bold text-slate-900 dark:text-white">{pet.petName}</h2>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">{pet.breed} - {pet.species}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { label: "Age", value: `${pet.age} years` },
                      { label: "Gender", value: pet.gender },
                      { label: "Color", value: pet.color },
                      { label: "Fee", value: `$${pet.adoptionFee}` },
                    ].map((item) => (
                      <div key={item.label} className="rounded-3xl bg-slate-50 p-4 text-slate-700 dark:bg-slate-950 dark:text-slate-200">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
                        <p className="mt-2 text-lg font-semibold">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                  <div className="rounded-3xl bg-slate-50 p-6 dark:bg-slate-950">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Who is {pet.petName}?</h3>
                    <p className="mt-3 text-slate-600 dark:text-slate-400">{pet.description}</p>
                  </div>
                  <div className="rounded-3xl bg-gradient-to-br from-pink-400 via-fuchsia-400 to-violet-500 p-6 text-white shadow-lg shadow-pink-500/20">
                    <h3 className="text-lg font-semibold">Paw personality</h3>
                    <p className="mt-3 text-sm leading-relaxed">Loves gentle play, cozy naps, and making new friends - perfect for a loving home.</p>
                  </div>
                </div>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-[36px] border border-slate-200 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-950/80">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Adoption request</h2>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">Complete the form below to submit your request and bring {pet.petName} home.</p>

                {pet.status === "Adopted" ? (
                  <div className="mt-6 rounded-3xl bg-rose-50 p-4 text-rose-700 dark:bg-rose-900/30 dark:text-rose-200">
                    This pet has already found a new family.
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Pickup date</label>
                    <input
                      type="date"
                      required
                      value={formData.pickupDate}
                      onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                      className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />

                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
                    <textarea
                      required
                      rows="4"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us why you'd be a great owner..."
                      className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-3xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-500 px-5 py-3 text-white font-semibold transition hover:opacity-95"
                    >
                      {submitting ? "Submitting..." : "Adopt Now"}
                    </button>
                  </form>
                )}
              </div>

              <div className="rounded-[36px] border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Owner contact</h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">Email: {pet.ownerEmail}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Phone: {pet.ownerPhone}</p>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
