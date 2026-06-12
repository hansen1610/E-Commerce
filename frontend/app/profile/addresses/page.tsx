"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { MapPin, Plus, Home, Briefcase, Phone, Trash2, CheckCircle2, Loader2, X } from "lucide-react";

interface Address {
  _id: string;
  label: string;
  receiverName: string;
  phone: string;
  fullAddress: string;
  postalCode: string;
  isDefault: boolean;
}

export default function AddressesPage() {
  const { token } = useAuth();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    label: "Home",
    receiverName: "",
    phone: "",
    fullAddress: "",
    postalCode: "",
    isDefault: false
  });

  const fetchAddresses = async () => {
    try {
      const res = await fetch("http://localhost:5000/addresses", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.status === "success") {
        setAddresses(data.data.addresses);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchAddresses();
  }, [token]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://localhost:5000/addresses", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.status === "success") {
        setIsModalOpen(false);
        fetchAddresses();
        setFormData({ label: "Home", receiverName: "", phone: "", fullAddress: "", postalCode: "", isDefault: false });
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Failed to save address.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fetch(`http://localhost:5000/addresses/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchAddresses();
    } catch (err) {
      console.error("Delete failed");
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-indigo-50 rounded-2xl">
            <MapPin className="w-8 h-8 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Shipping Addresses</h1>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Manage your delivery locations</p>
          </div>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="h-14 px-8 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add New Address
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-10 h-10 text-indigo-200 animate-spin" />
        </div>
      ) : addresses.length === 0 ? (
        <div className="py-20 text-center bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
          <MapPin className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <h3 className="text-xl font-black text-slate-400">No addresses saved yet</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {addresses.map((address) => (
            <div 
              key={address._id} 
              className={`p-8 bg-white border-2 rounded-[2rem] transition-all group relative overflow-hidden ${
                address.isDefault ? "border-indigo-500 shadow-xl shadow-indigo-50/50" : "border-slate-100 hover:border-indigo-100 shadow-sm"
              }`}
            >
              {address.isDefault && (
                <div className="absolute top-0 right-0 bg-indigo-500 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-bl-2xl">
                  Main Address
                </div>
              )}
              
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-xl ${address.isDefault ? "bg-indigo-100 text-indigo-600" : "bg-slate-50 text-slate-400 group-hover:text-indigo-500"}`}>
                  {address.label.toLowerCase() === 'office' ? <Briefcase className="w-5 h-5" /> : <Home className="w-5 h-5" />}
                </div>
                <span className="font-black text-slate-900 tracking-tight capitalize">{address.label}</span>
              </div>

              <div className="space-y-3 mb-8">
                <p className="font-bold text-slate-800">{address.receiverName}</p>
                <div className="flex items-center gap-2 text-slate-500 font-medium text-sm">
                  <Phone className="w-3.5 h-3.5" />
                  {address.phone}
                </div>
                <p className="text-sm text-slate-400 font-medium leading-relaxed">
                  {address.fullAddress}<br/>
                  {address.postalCode}
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                <button 
                  onClick={() => handleDelete(address._id)}
                  className="flex items-center gap-2 text-rose-300 hover:text-rose-500 font-bold text-xs uppercase tracking-widest transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Remove
                </button>
                
                {!address.isDefault && (
                  <button 
                    onClick={async () => {
                      await fetch(`http://localhost:5000/addresses/${address._id}`, {
                        method: "PUT",
                        headers: { 
                          "Content-Type": "application/json",
                          Authorization: `Bearer ${token}` 
                        },
                        body: JSON.stringify({ isDefault: true })
                      });
                      fetchAddresses();
                    }}
                    className="text-indigo-400 hover:text-indigo-600 font-black text-xs uppercase tracking-widest transition-colors"
                  >
                    Set as Default
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Address Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-10">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">New Address</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-slate-200 rounded-xl transition-colors text-slate-400"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleCreate} className="p-10 space-y-6">
              {error && <p className="text-rose-500 font-bold text-sm bg-rose-50 p-4 rounded-2xl">{error}</p>}
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-4">Label</label>
                  <select 
                    className="w-full h-14 px-6 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-50 outline-none"
                    value={formData.label}
                    onChange={(e) => setFormData({...formData, label: e.target.value})}
                  >
                    <option>Home</option>
                    <option>Office</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-4">Postal Code</label>
                  <input 
                    type="text" required placeholder="12345"
                    className="w-full h-14 px-6 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-50 outline-none"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-4">Receiver Name</label>
                <input 
                  type="text" required placeholder="John Doe"
                  className="w-full h-14 px-6 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-50 outline-none"
                  value={formData.receiverName}
                  onChange={(e) => setFormData({...formData, receiverName: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-4">Phone Number</label>
                <input 
                  type="text" required placeholder="+62 812..."
                  className="w-full h-14 px-6 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-50 outline-none"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-4">Full Address</label>
                <textarea 
                  required placeholder="Street name, building number..."
                  className="w-full p-6 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-50 outline-none min-h-[100px]"
                  value={formData.fullAddress}
                  onChange={(e) => setFormData({...formData, fullAddress: e.target.value})}
                />
              </div>

              <div className="flex items-center gap-3 py-2">
                <input 
                  type="checkbox" id="isDefault" className="w-5 h-5 accent-indigo-600"
                  checked={formData.isDefault}
                  onChange={(e) => setFormData({...formData, isDefault: e.target.checked})}
                />
                <label htmlFor="isDefault" className="text-sm font-bold text-slate-600 cursor-pointer">Set as default address</label>
              </div>

              <button 
                type="submit"
                className="w-full h-16 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Save Address
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
