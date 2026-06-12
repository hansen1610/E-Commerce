"use client";

import { useWallet } from "@/hooks/useWallet";
import { Skeleton } from "./ui/Skeleton";
import { Wallet, TrendingUp, ShieldCheck } from "lucide-react";

/**
 * v3.2 Premium Wallet Dashboard Component
 */
export default function WalletCard() {
  const { data, isLoading, isError } = useWallet();

  if (isLoading) return (
    <div className="h-44 bg-white rounded-3xl border border-slate-100 p-8 shadow-sm animate-pulse">
      <Skeleton className="h-20 rounded-2xl" />
    </div>
  );
  
  if (isError) return (
    <div className="premium-card border-rose-100 bg-rose-50 p-6 text-rose-600 flex items-center gap-3">
      <Wallet className="h-5 w-5" />
      <span className="text-sm font-bold">Ledger Disconnected</span>
    </div>
  );

  const balance = data.data.balance;

  return (
    <div className="relative overflow-hidden p-8 rounded-[2rem] bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 text-white shadow-xl shadow-indigo-200 group transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl">
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl -mr-16 -mt-16 rounded-full group-hover:bg-white/20 transition-all duration-700" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-cyan-400/10 blur-3xl rounded-full" />
      
      <div className="relative z-10 flex flex-col h-full justify-between gap-6">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h2 className="text-xs font-bold text-indigo-100 uppercase tracking-[0.2em] flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-300" />
              Atomic Ledger Balance
            </h2>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-outfit font-black tracking-tighter">
                ${balance.toLocaleString()}
              </span>
              <span className="text-indigo-200 text-sm font-bold uppercase tracking-widest">USD</span>
            </div>
          </div>
          <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/20 group-hover:rotate-12 transition-transform duration-500">
            <Wallet className="h-6 w-6 text-indigo-100" />
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
            <TrendingUp className="h-4 w-4" />
            +12.4% from shards
          </div>
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-6 h-6 rounded-full border-2 border-indigo-700 bg-indigo-500 flex items-center justify-center text-[8px] font-bold">
                S{i}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
