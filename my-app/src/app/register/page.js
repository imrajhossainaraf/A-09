import { Register } from "@/components/register";
import Image from "next/image";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-zinc-100">
      <div className="flex w-full lg:w-3/5 flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8 bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-300 dark:border-slate-700">
          <div>
            <h2 className="mt-2 text-center text-3xl font-bold tracking-tight">
              Officer Registration
            </h2>
            <p className="mt-2 text-center text-sm text-slate-600 dark:text-slate-300">
              Create access credentials for secure portal usage.
            </p>
          </div>
          <div className="mt-8 flex justify-center">
            <Register />
          </div>
        </div>
      </div>

      <div className="hidden lg:block lg:w-2/5 relative bg-slate-900">
        <Image 
          src="/bcc3b828c7a38b1c9dacea7bdc2ebf66.jpg" 
          alt="Register background" 
          fill 
          className="object-cover object-center opacity-60"
          priority
        />
      </div>
    </div>
  );
}
