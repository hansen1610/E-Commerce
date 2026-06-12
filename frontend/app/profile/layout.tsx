"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Package, MapPin, LogOut, ChevronRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navItems = [
    { label: "General Information", href: "/profile", icon: User },
    { label: "Order History", href: "/profile/orders", icon: Package },
    { label: "My Addresses", href: "/profile/addresses", icon: MapPin },
  ];

  return (
    <div className="bg-slate-100 min-h-screen pt-10 pb-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100">
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-20 h-20 bg-indigo-600 rounded-3xl shadow-xl shadow-indigo-100 flex items-center justify-center text-white text-3xl font-black mb-4">
                {user?.name.charAt(0)}
              </div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">{user?.name}</h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{user?.email}</p>
            </div>

            <nav className="space-y-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between p-4 rounded-2xl transition-all group ${
                      isActive 
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100" 
                        : "hover:bg-slate-50 text-slate-600"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className={`w-5 h-5 ${isActive ? "text-white" : "text-slate-400 group-hover:text-indigo-500"}`} />
                      <span className="text-sm font-bold tracking-tight">{item.label}</span>
                    </div>
                    {!isActive && <ChevronRight className="w-4 h-4 text-slate-300 transition-transform group-hover:translate-x-1" />}
                  </Link>
                );
              })}
              
              <button 
                onClick={logout}
                className="w-full flex items-center gap-3 p-4 rounded-2xl text-rose-500 hover:bg-rose-50 transition-all group mt-6"
              >
                <LogOut className="w-5 h-5 text-rose-300 group-hover:text-rose-500" />
                <span className="text-sm font-bold tracking-tight">Logout</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-3">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 min-h-[600px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
