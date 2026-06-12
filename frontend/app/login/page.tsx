"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { ShoppingBag, Mail, Lock, ArrowRight, Loader2, Github, Chrome, Facebook } from "lucide-react";

/**
 * v3.8 Premium Login Page
 * Tech-Marketplace Blue/Purple Redesign
 */
export default function LoginPage() {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "", role: "buyer" });
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.status === "success") {
        login(data.data.user, data.token);
      } else {
        setError(data.message || "Invalid credentials. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please ensure the backend is running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      
      {/* 🚀 Left Section: Branded Banner (Visible on LG+) */}
      <section className="hidden lg:flex lg:w-[70%] bg-gradient-to-br from-indigo-700 via-indigo-600 to-purple-700 items-center justify-center p-20 relative overflow-hidden">
        {/* Dynamic Background Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-black/5 rounded-full blur-3xl" />
        
        <div className="relative z-10 text-center max-w-lg">
          <div className="bg-white/20 p-8 rounded-[3rem] backdrop-blur-md inline-block mb-10 border border-white/30 shadow-2xl">
            <ShoppingBag className="w-24 h-24 text-white drop-shadow-lg" />
          </div>
          <h1 className="text-7xl font-black text-white tracking-tight mb-4 drop-shadow-md">
            Marketplace
          </h1>
          <p className="text-2xl font-medium text-white/90 tracking-wide leading-relaxed">
            Premium tech discovery & seamless trade <br />
            <span className="text-white font-black opacity-100 italic">Advanced infrastructure at your fingertips.</span>
          </p>
          
          <div className="mt-16 flex items-center justify-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-white/20 bg-white/10 backdrop-blur-sm" />
              ))}
            </div>
            <p className="text-white/80 text-sm font-bold uppercase tracking-widest">
              Trusted by Enterprise Teams
            </p>
          </div>
        </div>
      </section>

      {/* 🔐 Right Section: Login Form (30% or 100% Mobile) */}
      <section className="w-full lg:w-[30%] flex items-center justify-center p-8 bg-slate-50 relative">
        <div className="w-full max-w-sm">
          
          {/* Header for Mobile only */}
          <div className="lg:hidden flex flex-col items-center mb-10 text-center">
            <div className="bg-indigo-600 p-4 rounded-2xl shadow-xl shadow-indigo-100 mb-4">
              <ShoppingBag className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Marketplace</h1>
            <p className="text-indigo-600 font-black uppercase text-[10px] tracking-[0.3em] mt-2">Premium Tech discovery</p>
          </div>

          <div className="bg-white p-8 lg:p-0 lg:bg-transparent rounded-3xl shadow-2xl lg:shadow-none border border-slate-100 lg:border-none">
            <div className="mb-10 lg:text-left text-center">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Login</h2>
              <p className="text-slate-400 font-bold text-sm mt-2">Access your professional workspace</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {error && (
                <div className="p-4 bg-rose-50 text-rose-500 text-xs font-bold rounded-xl border border-rose-100 animate-in fade-in slide-in-from-top-2">
                  {error}
                </div>
              )}

              <div className="flex gap-3 p-1 bg-slate-100 rounded-xl mb-6">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'buyer' })}
                  className={`flex-1 flex items-center justify-center py-3 rounded-lg transition-all duration-300 ${
                    formData.role === 'buyer' 
                      ? 'bg-white shadow-md text-indigo-600 font-black' 
                      : 'text-slate-500 font-bold hover:bg-slate-200/50'
                  } text-[10px] uppercase tracking-widest`}
                >
                  Login as Buyer
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'seller' })}
                  className={`flex-1 flex items-center justify-center py-3 rounded-lg transition-all duration-300 ${
                    formData.role === 'seller' 
                      ? 'bg-white shadow-md text-indigo-600 font-black' 
                      : 'text-slate-500 font-bold hover:bg-slate-200/50'
                  } text-[10px] uppercase tracking-widest`}
                >
                  Login as Seller
                </button>
              </div>

              <div className="space-y-4">
                <div className="group">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1 mb-1.5 block group-focus-within:text-indigo-600">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <input
                      type="email"
                      placeholder="name@enterprise.com"
                      required
                      className="w-full h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-600 transition-all outline-none"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="group">
                  <div className="flex items-center justify-between ml-1 mb-1.5 ">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-indigo-600">Password</label>
                    <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:underline">Forgot?</Link>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                      <Lock className="w-5 h-5" />
                    </div>
                    <input
                      type="password"
                      placeholder="••••••••"
                      required
                      className="w-full h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-600 transition-all outline-none"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-14 bg-indigo-600 text-white rounded-xl font-black text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-1 active:scale-95 transition-all flex items-center justify-center gap-3 group"
              >
                {isLoading ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-10">
              <div className="relative flex items-center justify-center mb-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <span className="relative px-4 bg-slate-50 lg:bg-transparent text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Or business login</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="h-14 flex items-center justify-center gap-3 border border-slate-200 rounded-xl hover:bg-white hover:border-slate-300 transition-all group active:scale-95">
                  <Chrome className="w-5 h-5 text-slate-600 group-hover:text-blue-500" />
                  <span className="text-xs font-black uppercase tracking-widest text-slate-600">Google</span>
                </button>
                <button className="h-14 flex items-center justify-center gap-3 border border-slate-200 rounded-xl hover:bg-white hover:border-slate-300 transition-all group active:scale-95">
                  <Facebook className="w-5 h-5 text-slate-600 group-hover:text-blue-600" />
                  <span className="text-xs font-black uppercase tracking-widest text-slate-600">Facebook</span>
                </button>
              </div>
            </div>

            <div className="mt-10 text-center">
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">
                Need specialized access?{" "}
                <Link href="/register" className="text-indigo-600 font-black hover:text-indigo-700 ml-1 transition-colors">
                  Get Started
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
