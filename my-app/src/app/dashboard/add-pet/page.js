"use client";

import { useState } from "react";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function AddPet() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    petName: "",
    species: "Dog",
    breed: "",
    age: "",
    gender: "Male",
    color: "",
    imageURL: "",
    healthStatus: "",
    vaccinationStatus: "",
    location: "",
    adoptionFee: "",
    description: "",
    ownerPhone: "",
    ownerAddress: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/pets", formData);
      toast.success("Pet added successfully!");
      router.push("/dashboard/my-listings");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add pet");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Add a Pet for Adoption</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-1">Pet Name</label>
            <input type="text" name="petName" required value={formData.petName} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Species</label>
            <select name="species" value={formData.species} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900">
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Bird">Bird</option>
              <option value="Rabbit">Rabbit</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Breed</label>
            <input type="text" name="breed" required value={formData.breed} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Color</label>
            <input type="text" name="color" required value={formData.color} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900" placeholder="E.g., Black, Golden..." />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Age (Years)</label>
            <input type="number" name="age" required min="0" step="0.1" value={formData.age} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900">
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Image URL</label>
            <input type="url" name="imageURL" required value={formData.imageURL} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900" placeholder="https://..." />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Health Status</label>
            <input type="text" name="healthStatus" required value={formData.healthStatus} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900" placeholder="E.g., Healthy, special needs..." />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Vaccination Status</label>
            <input type="text" name="vaccinationStatus" required value={formData.vaccinationStatus} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900" placeholder="E.g., Fully vaccinated" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <input type="text" name="location" required value={formData.location} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900" placeholder="E.g., New York, NY" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Adoption Fee ($)</label>
            <input type="number" name="adoptionFee" required min="0" value={formData.adoptionFee} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Owner Phone</label>
            <input type="tel" name="ownerPhone" required value={formData.ownerPhone} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900" placeholder="+1..." />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Owner Address</label>
          <input type="text" name="ownerAddress" required value={formData.ownerAddress} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900" placeholder="123 Street, City, State..." />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea name="description" required rows="4" value={formData.description} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900"></textarea>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Owner Email</label>
          <input type="email" value={user?.email || ""} readOnly className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 text-slate-500 cursor-not-allowed" />
        </div>
        <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors w-full md:w-auto">
          {loading ? "Saving..." : "Add Pet"}
        </button>
      </form>
    </div>
  );
}
