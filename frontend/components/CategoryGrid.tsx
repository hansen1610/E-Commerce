"use client";

import React from "react";
import { 
  Laptop, 
  Watch, 
  Smartphone, 
  Camera, 
  Headphones, 
  Lightbulb, 
  Cpu, 
  Speaker 
} from "lucide-react";

const CATEGORIES = [
  { icon: <Laptop className="w-8 h-8" />, name: "Laptops" },
  { icon: <Watch className="w-8 h-8" />, name: "Wearables" },
  { icon: <Smartphone className="w-8 h-8" />, name: "Phones" },
  { icon: <Camera className="w-8 h-8" />, name: "Cameras" },
  { icon: <Headphones className="w-8 h-8" />, name: "Audio" },
  { icon: <Lightbulb className="w-8 h-8" />, name: "Gaming" },
  { icon: <Cpu className="w-8 h-8" />, name: "Components" },
  { icon: <Speaker className="w-8 h-8" />, name: "Accessories" },
];

/**
 * v3.8 Premium Category Discovery Grid
 * Seamless Indigo Integration
 */
export function CategoryGrid() {
  return (
    <div className="bg-white rounded-md overflow-hidden border border-slate-100 shadow-sm">
      <div className="p-4 border-b border-slate-50 flex items-center justify-between">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Discovery Hub</h3>
        <button className="text-xs font-black text-indigo-600 hover:text-indigo-700 tracking-widest uppercase transition-colors">
          More Categories
        </button>
      </div>
      
      <div className="grid grid-cols-4 md:grid-cols-8">
        {CATEGORIES.map((cat, idx) => (
          <button 
            key={idx}
            className="flex flex-col items-center justify-center p-6 border-r border-b border-slate-50 group hover:bg-slate-50 transition-all last:border-r-0"
          >
            <div className="text-slate-300 group-hover:text-indigo-600 group-hover:scale-110 transition-all mb-3">
              {cat.icon}
            </div>
            <span className="text-[11px] font-bold text-slate-500 group-hover:text-slate-900 text-center leading-tight">
              {cat.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
