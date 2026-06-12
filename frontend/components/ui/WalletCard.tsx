'use client';

import React from 'react';
import { Wallet, TrendingUp, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Glassmorphic WalletCard (v1)
 * Premium UI for balance display.
 */
export default function WalletCard({ balance }: { balance: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden group p-8 rounded-3xl bg-slate-900/50 border border-slate-800 shadow-2xl backdrop-blur-xl"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
        <Wallet size={120} />
      </div>
      
      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-center gap-2 text-slate-400 font-medium">
          <ShieldCheck size={18} className="text-indigo-500" />
          <span>Secured Marketplace Wallet</span>
        </div>
        
        <div className="flex flex-col">
          <span className="text-6xl font-black text-white tracking-tighter">
            ${balance.toLocaleString()}
          </span>
          <span className="text-slate-500 font-medium ml-1">Available Liquidity</span>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-800/50 flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-400 text-sm bg-emerald-500/10 px-3 py-1 rounded-full">
            <TrendingUp size={14} />
            <span>+12.5% this month</span>
          </div>
          <button className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold transition-colors">
            View Ledger
          </button>
        </div>
      </div>
    </motion.div>
  );
}
