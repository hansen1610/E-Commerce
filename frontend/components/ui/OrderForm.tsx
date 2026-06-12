'use client';

import React, { useState } from 'react';
import { Package, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { apiFetch } from '@/lib/api';

/**
 * OrderForm (v1)
 * Animated order submission component.
 */
export default function OrderForm({ onOrderCreated }: { onOrderCreated: (id: string) => void }) {
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState('507f191e810c19729de860ea');
  const [qty, setQty] = useState(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const res = await apiFetch('/orders', {
      method: 'POST',
      body: JSON.stringify({ productId: product, quantity: qty })
    });

    setLoading(false);
    if (res.success) {
      onOrderCreated(res.data.orderId);
    }
  };

  return (
    <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-xl">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <Package className="text-indigo-500" />
        New Marketplace Order
      </h2>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-400">Inventory Product ID</label>
          <input 
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-mono"
            placeholder="PROD-XXX"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-400">Order Quantity</label>
          <div className="flex items-center gap-4">
            <button 
              type="button"
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="w-12 h-12 rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition-colors"
            >
              -
            </button>
            <span className="text-2xl font-bold text-white w-8 text-center">{qty}</span>
            <button 
              type="button"
              onClick={() => setQty(qty + 1)}
              className="w-12 h-12 rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition-colors"
            >
              +
            </button>
          </div>
        </div>

        <button 
          disabled={loading}
          className="mt-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white p-5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
        >
          {loading ? 'Processing...' : (
            <><Plus size={20} /> Deploy Order</>
          )}
        </button>
      </form>
    </div>
  );
}
