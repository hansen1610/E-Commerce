"use client";

import React from "react";
import { useAuth } from "@/context/AuthContext";
import { User, Mail, Shield, Calendar } from "lucide-react";

export default function ProfilePage() {
  const { user } = useAuth();
  
  if (!user) return null;

  const infoFields = [
    { label: "Account Name", value: user.name, icon: User },
    { label: "Email Address", value: user.email, icon: Mail },
    { label: "Account Role", value: user.role, icon: Shield },
    { label: "Member Since", value: "March 2026", icon: Calendar },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-10">
        <div className="p-4 bg-indigo-50 rounded-2xl">
          <User className="w-8 h-8 text-indigo-600" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">General Information</h1>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Manage your personal account details</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {infoFields.map((field) => (
          <div key={field.label} className="p-8 bg-slate-50 border border-slate-100 rounded-[2rem] group hover:border-indigo-100 transition-all">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-2.5 bg-white rounded-xl shadow-sm text-slate-400 group-hover:text-indigo-500 transition-colors">
                <field.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{field.label}</span>
            </div>
            <p className="text-xl font-black text-slate-900 tracking-tight">{field.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 p-10 bg-gradient-to-br from-indigo-500 to-cyan-600 rounded-[2.5rem] text-white shadow-2xl shadow-indigo-200">
        <h3 className="text-2xl font-black tracking-tight mb-3">Security & Privacy</h3>
        <p className="text-indigo-50 font-medium mb-8 max-w-md">Your marketplace identity is protected by secure JWT authentication and high-integrity data storage.</p>
        <button className="px-8 h-14 bg-white text-indigo-600 rounded-2xl font-black text-sm shadow-xl hover:bg-slate-50 transition-all active:scale-95">
          Change Password
        </button>
      </div>
    </div>
  );
}
