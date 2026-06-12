'use client';

import React, { useState, useEffect } from 'react';
import { Activity, CheckCircle2, Loader2, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { apiFetch } from '@/lib/api';

/**
 * OrderStatus (v1)
 * Real-time polling tracker for distributed states.
 */
export default function OrderStatus({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<any>(null);
  const [polling, setPolling] = useState(true);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    let interval: any;
    if (polling && orderId) {
      interval = setInterval(async () => {
        const res = await apiFetch(`/orders/${orderId}`);
        if (res.success) {
          setOrder(res.data);
          if (res.data.status === 'completed' || res.data.status === 'paid') {
            // Processing complete or paid state reached
            if (res.data.status === 'completed') setPolling(false);
          }
        }
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [orderId, polling]);

  const handlePay = async () => {
    setPaying(true);
    const res = await apiFetch(`/orders/${orderId}/pay`, { method: 'POST' });
    if (res.success) {
      setOrder((prev: any) => ({ ...prev, status: 'processing' }));
      setPolling(true); // Restart polling for settlement
    }
    setPaying(false);
  };

  if (!order) return null;

  const getStatusColor = () => {
    switch (order.status) {
      case 'completed': return 'text-emerald-400';
      case 'processing': return 'text-amber-400';
      case 'pending': return 'text-indigo-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-white mb-1">Order Tracker</h3>
          <p className="text-xs text-slate-500 font-mono">{orderId}</p>
        </div>
        <div className={`flex items-center gap-2 font-bold ${getStatusColor()}`}>
          {polling && <Loader2 size={16} className="animate-spin" />}
          <span className="uppercase text-sm tracking-widest">{order.status}</span>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center text-slate-300">
          <span className="font-semibold text-lg">Total Amount</span>
          <span className="text-2xl font-black text-white">${order.amount}</span>
        </div>

        <div className="bg-slate-950/50 p-4 rounded-2xl flex items-center gap-4 border border-slate-900">
          <div className="p-3 bg-slate-800 rounded-xl">
            <Activity size={20} className="text-indigo-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Distributed State</p>
            <p className="text-sm text-slate-200">Processing on shard_{Math.abs(orderId.length % 10)}</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {order.status === 'pending' && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handlePay}
              disabled={paying}
              className="bg-emerald-600 hover:bg-emerald-500 text-white p-5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/20"
            >
              <CreditCard size={20} />
              {paying ? 'Authorizing...' : 'Release Payment'}
            </motion.button>
          )}

          {order.status === 'completed' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center gap-3 p-5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl font-bold"
            >
              <CheckCircle2 size={24} />
              Atomic Settlement Confirmed
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
