"use client";

import React from "react";
import { 
  Zap, 
  Wallet, 
  Ticket, 
  Smartphone, 
  Utensils, 
  ShoppingBag, 
  Gamepad2, 
  Gift 
} from "lucide-react";

const MENU_ITEMS = [
  { icon: <Zap className="w-6 h-6" />, label: "Flash Deals" },
  { icon: <Wallet className="w-6 h-6" />, label: "Top Up" },
  { icon: <Ticket className="w-6 h-6" />, label: "Vouchers" },
  { icon: <Smartphone className="w-6 h-6" />, label: "Electronics" },
  { icon: <Utensils className="w-6 h-6" />, label: "Food & Beverage" },
  { icon: <ShoppingBag className="w-6 h-6" />, label: "Apparel" },
  { icon: <Gamepad2 className="w-6 h-6" />, label: "Gaming" },
  { icon: <Gift className="w-6 h-6" />, label: "Rewards" },
];

/**
 * v3.8 Quick Action Menu
 * Indigo-Themed Unitary System
 */
export function QuickMenu() {
  return (
    <div className="bg-white rounded-md py-6 px-4 shadow-sm border border-slate-50">
      <div className="grid grid-cols-4 md:grid-cols-8 gap-y-8 gap-x-4">
        {MENU_ITEMS.map((item, idx) => (
          <button 
            key={idx}
            className="flex flex-col items-center gap-3 group transition-transform hover:-translate-y-1 active:scale-95"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
              {item.icon}
            </div>
            <span className="text-[11px] font-bold text-slate-500 group-hover:text-indigo-600 transition-colors text-center whitespace-nowrap">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
