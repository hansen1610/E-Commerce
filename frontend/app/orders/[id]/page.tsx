"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { 
  CheckCircle2, 
  Clock, 
  Package, 
  ArrowLeft, 
  Loader2,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  CreditCard
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

interface OrderData {
  orderId: string;
  status: string;
  amount: number;
  items: OrderItem[];
  createdAt: string;
}

export default function OrderPage() {
  const { id } = useParams();
  const { token } = useAuth();
  const router = useRouter();
  
  const [order, setOrder] = useState<OrderData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrder = async () => {
    try {
      const res = await fetch(`http://localhost:5000/orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.status === "success") {
        setOrder(data.data);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError("Failed to track order");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (token && id) {
      fetchOrder();
      
      // Polling for status updates if not complete
      const interval = setInterval(() => {
        if (order && (order.status === 'pending' || order.status === 'processing')) {
          fetchOrder();
        }
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [token, id, order?.status]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-indigo-200 animate-spin" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-12 rounded-[3rem] shadow-xl max-w-md w-full">
          <h1 className="text-2xl font-black text-rose-500 mb-4">Tracking Failed</h1>
          <p className="text-slate-500 font-medium mb-8">{error || "Order not found"}</p>
          <button onClick={() => router.push("/")} className="w-full h-14 bg-slate-900 text-white rounded-2xl font-bold">Back to Home</button>
        </div>
      </div>
    );
  }

  const isComplete = order.status === 'completed' || order.status === 'paid' || order.status === 'shipped';

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Navigation */}
        <button 
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 font-bold text-xs uppercase tracking-widest mb-10 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Marketplace Home
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Status Card */}
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl p-10 relative overflow-hidden">
              <div className="flex items-start justify-between relative z-10">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                    {isComplete ? <CheckCircle2 size={12} /> : <Clock size={12} className="animate-pulse" />}
                    {order.status}
                  </div>
                  <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-2">Order Confirmed</h1>
                  <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Transaction ID: {order.orderId.slice(-8).toUpperCase()}</p>
                </div>
              </div>

              {/* Progress Steps */}
              <div className="mt-12 flex items-center justify-between relative">
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -translate-y-1/2" />
                <div 
                  className="absolute top-1/2 left-0 h-1 bg-indigo-500 -translate-y-1/2 transition-all duration-1000" 
                  style={{ width: isComplete ? '100%' : '50%' }}
                />
                
                {[
                  { label: "Placed", active: true, done: true },
                  { label: "Processing", active: order.status !== 'pending', done: isComplete },
                  { label: "Settled", active: isComplete, done: isComplete },
                ].map((s, idx) => (
                  <div key={idx} className="relative z-10 flex flex-col items-center gap-3">
                    <div className={`w-10 h-10 rounded-full border-4 flex items-center justify-center transition-colors ${
                      s.done ? "bg-indigo-600 border-indigo-100 text-white" : s.active ? "bg-white border-indigo-500 text-indigo-500" : "bg-white border-slate-100 text-slate-200"
                    }`}>
                      {s.done ? <CheckCircle2 size={18} /> : <Package size={18} />}
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${s.active ? 'text-slate-900' : 'text-slate-300'}`}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Items List */}
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-10">
              <h3 className="text-xl font-black text-slate-900 mb-8 tracking-tight">Technical Inventory</h3>
              <div className="space-y-6">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-4 border-b border-slate-50 last:border-0">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center">
                        <Smartphone className="w-6 h-6 text-slate-300" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">{item.name || 'Core Module'}</h4>
                        <p className="text-xs text-slate-400 font-bold">QTY: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-black text-indigo-600">${item.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8">
              <h3 className="text-lg font-black text-slate-900 mb-6 tracking-tight">Settlement</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-slate-400 uppercase tracking-widest">Subtotal</span>
                  <span className="text-slate-900">${order.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-slate-400 uppercase tracking-widest">Network Fee</span>
                  <span className="text-emerald-500 uppercase tracking-widest">$0.00</span>
                </div>
                <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Pay</span>
                  <span className="text-2xl font-black text-indigo-600">${order.amount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
              <ShieldCheck className="absolute -bottom-4 -right-4 w-32 h-32 text-indigo-500/10 group-hover:scale-110 transition-transform" />
              <div className="relative z-10">
                <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-4 text-indigo-400">
                  <ShieldCheck size={20} />
                </div>
                <h4 className="font-black text-lg mb-2">Atomic Settlement</h4>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">
                  This transaction is secured via the marketplace's internal ledger with end-to-end verification.
                </p>
                <button className="flex items-center gap-2 text-indigo-400 text-[10px] font-black uppercase tracking-widest mt-6 hover:text-indigo-300 transition-colors">
                  View on Ledger <ExternalLink size={12} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
