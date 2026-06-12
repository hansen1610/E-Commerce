"use client";

import { useOrder } from "@/hooks/useOrder";
import { Badge } from "./ui/Badge";
import { Skeleton } from "./ui/Skeleton";
import { Copy, Hash, Info, Landmark } from "lucide-react";

/**
 * v3.2 Premium Order Status Polling Display
 */
export default function OrderStatus({ id }: { id?: string }) {
  const { data, isLoading, error } = useOrder(id || "");

  if (!id) return (
    <div className="premium-card bg-slate-50 border-dashed border-2 border-slate-200 py-12 flex flex-col items-center justify-center gap-4 text-center">
      <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
        <div className="w-5 h-5 bg-indigo-100 rounded-full animate-ping" />
      </div>
      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
        Monitoring Network...
      </p>
      <p className="text-xs text-slate-400 max-w-[200px]">
        Initiate an order to see its atomic settlement status here.
      </p>
    </div>
  );

  if (isLoading) return (
    <div className="premium-card animate-pulse shadow-sm">
      <Skeleton className="h-40 rounded-3xl" />
    </div>
  );
  
  if (error || !data) return (
    <div className="premium-card border-rose-200 bg-rose-50 p-6 flex flex-col gap-4 text-rose-700">
      <div className="flex items-center gap-3">
        <div className="bg-rose-100 p-2 rounded-xl">
          <Info className="h-5 w-5" />
        </div>
        <p className="font-bold">Distributed Node Sync Error</p>
      </div>
      <p className="text-sm opacity-80 leading-relaxed">
        Unable to retrieve atomic state for order {id ? `#${id.slice(-8)}` : "unknown"}. 
        The node may be temporarily unreachable.
      </p>
    </div>
  );

  const order = data.data;
  if (!order) return null;

  return (
    <div className="premium-card flex flex-col gap-6 group">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] flex items-center gap-1.5">
            <Hash className="h-3 w-3" />
            Distributed Order Entry
          </p>
          <h1 className="text-2xl font-outfit font-black text-slate-800 tracking-tight flex items-center gap-2">
            #{order.orderId.slice(-8).toUpperCase()}
            <button className="p-1 hover:bg-slate-100 rounded-md transition-colors" title="Copy ID">
              <Copy className="h-3.5 w-3.5 text-slate-300 hover:text-indigo-500" />
            </button>
          </h1>
        </div>
        <div className="mt-1">
          <Badge status={order.status} />
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-8 border-t border-slate-100 pt-6">
        <div className="space-y-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
             <Landmark className="h-3 w-3" />
             Settlement
          </p>
          <p className="text-3xl font-outfit font-extrabold text-indigo-600 tracking-tight">
            ${order.amount.toLocaleString()} 
            <span className="text-xs font-bold text-slate-400 ml-1 uppercase">USD</span>
          </p>
        </div>
        
        <div className="space-y-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">System ID</p>
          <p className="text-[10px] font-mono text-slate-400 break-all leading-tight">
            {order.orderId}
          </p>
        </div>
      </div>

      {order.status === 'completed' && (
        <div className="mt-2 p-3 bg-emerald-50 rounded-2xl flex items-center gap-2.5 text-emerald-700 text-xs font-bold animate-in zoom-in-95 duration-500">
          <div className="bg-emerald-500 text-white p-1 rounded-full">
            <CheckCircle2 className="h-3 w-3" />
          </div>
          Atomic settlement finalized across shards.
        </div>
      )}
    </div>
  );
}

// Add this icon if missing from imports
import { CheckCircle2 } from "lucide-react";
