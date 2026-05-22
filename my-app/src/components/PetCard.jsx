import Link from "next/link";
import { motion } from "framer-motion";

export default function PetCard({ pet }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.01 }}
      className="group overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition-transform duration-300 hover:shadow-[0_28px_90px_rgba(99,102,241,0.12)] dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="relative h-64 overflow-hidden rounded-t-[32px]">
        <img src={pet.imageURL} alt={pet.petName} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/80 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 shadow-sm dark:bg-slate-900/90 dark:text-slate-100">
          {pet.species}
        </span>
      </div>

      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white truncate">{pet.petName}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{pet.breed}</p>
          </div>
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${pet.status === "Adopted" ? "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"}`}>
            {pet.status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm text-slate-600 dark:text-slate-400">
          <span className="rounded-2xl bg-slate-50 px-3 py-2 dark:bg-slate-950">Age: {pet.age}</span>
          <span className="rounded-2xl bg-slate-50 px-3 py-2 dark:bg-slate-950">Gender: {pet.gender}</span>
        </div>

        <Link
          href={`/pet/${pet._id}`}
          className="inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 transition hover:opacity-95"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}
