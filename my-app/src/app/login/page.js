"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import Navbar from "@/components/navbar";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);
  const { login, setUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Load Google Sign-In script
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com",
          callback: handleGoogleLogin,
        });
        window.google.accounts.id.renderButton(
          document.getElementById("google-button-container"),
          {
            theme: "outline",
            size: "large",
            width: "100%",
            text: "signin",
          }
        );
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success("Successfully logged in!");
      router.push("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  const handleGoogleLogin = async (credentialResponse) => {
    setGoogleLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/auth/google", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: credentialResponse.credential,
        }),
        credentials: "include",
      });

      const data = await response.json();

      if (response.ok && data.confirmation) {
        setUser(data.user);
        toast.success("Successfully logged in with Google!");
        router.push("/");
      } else {
        toast.error(data.message || "Google login failed");
      }
    } catch (error) {
      console.error("Google login error:", error);
      toast.error("Failed to login with Google");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(circle_at_top_left,_rgba(251,207,232,0.18),_transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(96,165,250,0.16),_transparent_18%)]">
      <Navbar />
      <div className="grow grid place-items-center px-5 py-10">
        <div className="grid gap-8 rounded-[40px] border border-slate-200 bg-white/95 p-8 shadow-[0_30px_80px_rgba(99,102,241,0.08)] dark:border-slate-800 dark:bg-slate-950/90 md:grid-cols-[0.95fr_0.95fr] md:p-10">
          <div className="rounded-[32px] bg-gradient-to-br from-pink-500 via-fuchsia-500 to-violet-500 p-8 text-white shadow-lg shadow-pink-500/20">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.2em] text-pink-100">Welcome back!</p>
              <h2 className="text-4xl font-bold">Sign in to continue your pet rescue adventure.</h2>
              <p className="text-slate-100/90">Find your next furry friend and manage adoption requests with a friendly, colorful experience.</p>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-6 text-center">Welcome Back</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-3xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 transition hover:opacity-95"
              >
                Log In
              </button>
            </form>

            <div className="my-6 flex items-center gap-4">
              <div className="flex-1 h-px bg-slate-300 dark:bg-slate-700" />
              <span className="text-sm text-slate-500 dark:text-slate-400">or</span>
              <div className="flex-1 h-px bg-slate-300 dark:bg-slate-700" />
            </div>

            <div id="google-button-container" className="flex justify-center mb-6" />

            <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="font-semibold text-pink-600 hover:underline dark:text-pink-300">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
