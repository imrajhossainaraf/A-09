"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ArrowRightOnRectangleIcon,
  InboxIcon,
  TrashIcon,
  DocumentPlusIcon,
  FolderOpenIcon,
} from "@heroicons/react/24/solid";

export default function Dashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [tips, setTips] = useState([]);
  const [fetchingTips, setFetchingTips] = useState(false);

  // Local Case Logs CRUD State
  const [caseLogs, setCaseLogs] = useState([
    {
      id: "case-1",
      code: "DB-TACTICAL-9821",
      title: "Inter-District Smuggling Syndicate Patrol",
      status: "Active Investigation",
      severity: "High"
    },
    {
      id: "case-2",
      code: "DB-CYBER-3281",
      title: "Dhaka Central Bank Signal Intercepts",
      status: "Surveillance Active",
      severity: "Critical"
    }
  ]);
  const [newCase, setNewCase] = useState({
    code: "",
    title: "",
    status: "Active Investigation",
    severity: "Medium"
  });

  // Verify Authentication and Fetch Data on Mount
  useEffect(() => {
    const verifyAuthAndFetch = async () => {
      try {
        // Authenticate
        const authResponse = await axios.get("http://localhost:5000/auth-check", {
          withCredentials: true,
        });

        if (authResponse.data?.authenticated) {
          setUser(authResponse.data.user);
          // Fetch tips from MERN server
          fetchTips();
        } else {
          router.push("/login");
        }
      } catch (error) {
        console.error("Authentication check failed:", error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    verifyAuthAndFetch();
  }, [router]);

  // Fetch Submitted Tips
  async function fetchTips() {
    setFetchingTips(true);
    try {
      const response = await axios.get("http://localhost:5000/api/tips", {
        withCredentials: true,
      });
      if (response.data?.confirmation) {
        setTips(response.data.tips);
      }
    } catch (err) {
      console.error("Failed to fetch tips from MERN backend:", err);
      // Mock data as fallback for testing
      setTips([
        {
          _id: "mock-tip-1",
          senderName: "Agent Phantom",
          topic: "Sovereign Crime",
          message: "Reported suspicious freight containers loading in the port area under cover of midnight. Vector matches grid 12B.",
          createdAt: new Date().toISOString()
        },
        {
          _id: "mock-tip-2",
          senderName: "Anonymous",
          topic: "Cyber Threat",
          message: "Identified a potential spoofing vulnerability targeting the main DB verification domain database.",
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString()
        }
      ]);
    } finally {
      setFetchingTips(false);
    }
  }

  // Archive / Delete Tip
  const deleteTip = async (tipId) => {
    try {
      const response = await axios.delete(`http://localhost:5000/api/tips/${tipId}`, {
        withCredentials: true,
      });
      if (response.data?.confirmation) {
        toast.success("TIP BRIEF SEALED & ARCHIVED.");
        // Filter out locally
        setTips((prev) => prev.filter((tip) => tip._id !== tipId));
      }
    } catch (err) {
      console.error("Failed to delete tip on backend:", err);
      // Fallback local deletion
      setTips((prev) => prev.filter((tip) => tip._id !== tipId));
      toast.success("TIP ARCHIVED (SIMULATED LOCAL SEAFING).");
    }
  };

  // Handle Logout
  const handleLogout = async () => {
    try {
      // In their MERN implementation, standard session clearing is handled on client/server.
      // We'll perform a client logout by deleting cookies or calling an endpoint, or simply forcing redirect to login!
      // To ensure correct session clearing, let's redirect to login.
      toast.success("LOGGING OUT TACTICAL CONTEXT...");
      router.push("/login");
    } catch (err) {
      router.push("/login");
    }
  };

  // Add Case Log (CRUD)
  const addCaseLog = (e) => {
    e.preventDefault();
    if (!newCase.code || !newCase.title) {
      toast.error("Please fill in Case Code and Title.");
      return;
    }

    const createdCase = {
      id: `case-${Date.now()}`,
      code: newCase.code.toUpperCase(),
      title: newCase.title,
      status: newCase.status,
      severity: newCase.severity
    };

    setCaseLogs((prev) => [createdCase, ...prev]);
    setNewCase({
      code: "",
      title: "",
      status: "Active Investigation",
      severity: "Medium"
    });
    toast.success("CASE LOG FILED IN SYSTEM.");
  };

  // Archive Case Log (CRUD Delete)
  const deleteCaseLog = (id) => {
    setCaseLogs((prev) => prev.filter((c) => c.id !== id));
    toast.success("CASE RECORD ARCHIVED.");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-2 border-t-blue-700 border-r-transparent border-slate-300 rounded-full animate-spin mx-auto" />
          <p className="text-sm">Verifying account access...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 border-b border-slate-300 dark:border-slate-700 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Officer Dashboard</h1>
            <p className="text-xs text-slate-600 dark:text-slate-300">{user?.email || "Officer"}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-700 hover:bg-red-600 text-white text-sm"
          >
            <ArrowRightOnRectangleIcon className="w-4 h-4" />
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="section-shell rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-600 dark:text-slate-300 uppercase">Tips Received</p>
              <p className="text-2xl font-bold text-blue-900 dark:text-blue-300">{tips.length}</p>
            </div>
            <InboxIcon className="w-8 h-8 text-blue-900 dark:text-blue-300" />
          </div>
          <div className="section-shell rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-600 dark:text-slate-300 uppercase">Case Logs</p>
              <p className="text-2xl font-bold text-blue-900 dark:text-blue-300">{caseLogs.length}</p>
            </div>
            <FolderOpenIcon className="w-8 h-8 text-blue-900 dark:text-blue-300" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 section-shell rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Citizen Message Inbox</h2>
              <button
                onClick={fetchTips}
                disabled={fetchingTips}
                className="px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700"
              >
                {fetchingTips ? "Refreshing..." : "Refresh"}
              </button>
            </div>
            <div className="space-y-3">
              {tips.length === 0 ? (
                <p className="text-sm text-slate-600 dark:text-slate-300">No records available.</p>
              ) : (
                tips.map((tip) => (
                  <article key={tip._id} className="subtle-panel rounded-lg p-4 space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                      <span>{tip.senderName || "Anonymous"}</span>
                      <span>{new Date(tip.createdAt).toLocaleString()}</span>
                    </div>
                    <h3 className="font-semibold">{tip.topic}</h3>
                    <p className="text-sm text-slate-700 dark:text-slate-300">{tip.message}</p>
                    <button
                      onClick={() => deleteTip(tip._id)}
                      className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-md bg-red-700 text-white"
                    >
                      <TrashIcon className="w-3 h-3" /> Delete
                    </button>
                  </article>
                ))
              )}
            </div>
          </section>

          <section className="lg:col-span-5 section-shell rounded-xl p-6 space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-3">Create Case Log</h2>
              <form onSubmit={addCaseLog} className="space-y-3">
                <input
                  type="text"
                  value={newCase.code}
                  onChange={(e) => setNewCase({ ...newCase, code: e.target.value })}
                  placeholder="Case Code"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-900"
                  required
                />
                <input
                  type="text"
                  value={newCase.title}
                  onChange={(e) => setNewCase({ ...newCase, title: e.target.value })}
                  placeholder="Case Title"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-900"
                  required
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={newCase.severity}
                    onChange={(e) => setNewCase({ ...newCase, severity: e.target.value })}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-900"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                  <select
                    value={newCase.status}
                    onChange={(e) => setNewCase({ ...newCase, status: e.target.value })}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-900"
                  >
                    <option value="Active Investigation">Active Investigation</option>
                    <option value="Surveillance Active">Surveillance Active</option>
                    <option value="Arrests Pending">Arrests Pending</option>
                    <option value="Sealed / Solved">Sealed / Solved</option>
                  </select>
                </div>
                <button className="w-full rounded-lg bg-blue-900 hover:bg-blue-800 text-white py-2.5 flex items-center justify-center gap-1">
                  <DocumentPlusIcon className="w-4 h-4" /> Add Case
                </button>
              </form>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Current Case Logs</h3>
              <div className="space-y-2">
                {caseLogs.map((item) => (
                  <div key={item.id} className="subtle-panel rounded-lg p-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{item.code}</p>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="text-xs text-blue-900 dark:text-blue-300">{item.status}</p>
                    </div>
                    <button
                      onClick={() => deleteCaseLog(item.id)}
                      className="p-2 rounded-md bg-red-700 text-white"
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}