"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Link from "next/link";

export default function MyListings() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPetRequests, setSelectedPetRequests] = useState(null);
  const [requestsModalOpen, setRequestsModalOpen] = useState(false);

  const fetchPets = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/owner/pets");
      setPets(res.data);
    } catch (err) {
      toast.error("Failed to fetch listings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      fetchPets();
    }, 0);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this pet?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/pets/${id}`);
      toast.success("Pet deleted successfully");
      fetchPets();
    } catch (err) {
      toast.error("Failed to delete pet");
    }
  };

  const handleOpenRequests = async (petId) => {
    try {
      const res = await axios.get("http://localhost:5000/api/requests/owner");
      const petRequests = res.data.filter((req) => req.petId === petId);
      setSelectedPetRequests(petRequests);
      setRequestsModalOpen(true);
    } catch (err) {
      toast.error("Failed to fetch requests");
    }
  };

  const handleUpdateStatus = async (requestId, status) => {
    try {
      await axios.put(`http://localhost:5000/api/requests/${requestId}/status`, { status });
      toast.success(`Request ${status} successfully`);
      setRequestsModalOpen(false);
      fetchPets();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">My Listings</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-50 dark:bg-slate-900 p-4 rounded-xl border border-blue-100 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Listings</p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{pets.length}</p>
        </div>
        <div className="bg-green-50 dark:bg-slate-900 p-4 rounded-xl border border-green-100 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">Available</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            {pets.filter(p => p.status === "Available").length}
          </p>
        </div>
        <div className="bg-purple-50 dark:bg-slate-900 p-4 rounded-xl border border-purple-100 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">Adopted</p>
          <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {pets.filter(p => p.status === "Adopted").length}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>
      ) : pets.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-sm">
                <th className="py-3 font-semibold">Pet</th>
                <th className="py-3 font-semibold">Price</th>
                <th className="py-3 font-semibold">Status</th>
                <th className="py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pets.map(pet => (
                <tr key={pet._id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/50">
                  <td className="py-4">
                    <div className="flex items-center space-x-3">
                      <img src={pet.imageURL} alt={pet.petName} className="w-12 h-12 rounded-lg object-cover" />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{pet.petName}</p>
                        <p className="text-xs text-slate-500">{pet.species}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-slate-700 dark:text-slate-300">${pet.adoptionFee}</td>
                  <td className="py-4">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                      pet.status === "Adopted" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                    }`}>
                      {pet.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => handleOpenRequests(pet._id)} className="text-xs bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/40 dark:text-blue-300 px-3 py-1 rounded-md transition-colors">Requests</button>
                      <Link href={`/pet/${pet._id}`} className="text-xs bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 px-3 py-1 rounded-md transition-colors">View</Link>
                      <button onClick={() => handleDelete(pet._id)} className="text-xs bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/40 dark:text-red-300 px-3 py-1 rounded-md transition-colors">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-slate-500">You haven&apos;t listed any pets yet.</p>
      )}

      {/* Requests Modal */}
      {requestsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Adoption Requests</h3>
              <button onClick={() => setRequestsModalOpen(false)} className="text-slate-500 hover:text-slate-700 dark:hover:text-white">✕</button>
            </div>
            
            {selectedPetRequests && selectedPetRequests.length > 0 ? (
              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                {selectedPetRequests.map(req => (
                  <div key={req._id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                    <p className="font-semibold text-slate-900 dark:text-white">{req.requesterName}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{req.requesterEmail}</p>
                    <p className="text-sm font-medium">Pickup: {new Date(req.pickupDate).toLocaleDateString()}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 italic mt-2">&quot;{req.message}&quot;</p>
                    <p className="text-sm font-bold mt-2">Status: {req.status}</p>
                    
                    {req.status === "pending" && (
                      <div className="flex gap-2 mt-4">
                        <button onClick={() => handleUpdateStatus(req._id, "approved")} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">Approve</button>
                        <button onClick={() => handleUpdateStatus(req._id, "rejected")} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">Reject</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500">No requests for this pet yet.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
