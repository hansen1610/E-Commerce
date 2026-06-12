"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api";
import { useRouter } from "next/navigation";
import { Button } from "./ui/Button";
import { Package, Hash, Layers, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

/**
 * v3.2 Premium Order Formation Component
 */
export default function OrderForm() {
  const [productId, setProductId] = useState("507f191e810c19729de860ea");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const res = await apiFetch("/orders", {
        method: "POST",
        body: JSON.stringify({ productId, quantity }),
      });

      setSuccess(true);
      // Wait a bit to show success before redirecting
      setTimeout(() => {
        router.push(`/order/${res.data.orderId}`);
      }, 800);
    } catch (err: any) {
      setError(err.message || "Failed to initiate order settlement.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="premium-card">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-indigo-100 p-3 rounded-2xl">
          <Layers className="h-6 w-6 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-2xl font-outfit font-bold text-slate-800">Order Formation</h2>
          <p className="text-sm text-slate-400 font-medium">Initialize distributed settlement pipeline</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 ml-1 flex items-center gap-1.5">
              <Hash className="h-3.5 w-3.5" />
              Product Specification (ID)
            </label>
            <div className="relative group">
              <input
                placeholder="Enter Product ObjectId"
                required
                className="w-full bg-slate-50 border border-slate-200 p-4 pl-12 rounded-2xl text-slate-700 font-mono text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all group-hover:border-slate-300"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
              />
              <Package className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300 group-hover:text-indigo-400 transition-colors" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 ml-1 flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5" />
              Batch Quantity
            </label>
            <input
              type="number"
              min="1"
              required
              className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-slate-700 font-bold focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all hover:border-slate-300"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="pt-2">
          <Button 
            type="submit" 
            isLoading={loading} 
            className="w-full h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all font-bold text-lg flex items-center justify-center gap-2 group"
          >
            {success ? (
              <span className="flex items-center gap-2 animate-in zoom-in-95 duration-300">
                <CheckCircle2 className="h-5 w-5" />
                Settlement Initiated
              </span>
            ) : (
              <>
                Deploy Order Pipeline
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </Button>
        </div>
      </form>

      {error && (
        <div className="mt-4 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-3 text-rose-600 text-sm font-medium animate-in slide-in-from-top-2">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          {error}
        </div>
      )}
    </div>
  );
}
