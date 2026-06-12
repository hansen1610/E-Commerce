"use client";

import { useParams, useRouter } from "next/navigation";
import OrderStatus from "@/components/OrderStatus";
import { usePayOrder } from "@/hooks/usePayOrder";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, CreditCard, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

/**
 * v3.2 Premium Order Detail & Settlement Pipeline
 */
export default function OrderDetail() {
  const { id } = useParams();
  const mutation = usePayOrder(id as string);

  return (
    <div className="min-h-screen bg-slate-100 pb-20">
      {/* Mini Hero Header */}
      <div className="bg-indigo-600 pt-12 pb-24 px-6 text-white text-center">
        <div className="max-w-4xl mx-auto space-y-4">
           <Link href="/" className="inline-flex items-center gap-2 text-indigo-200 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest mb-4">
            <ArrowLeft className="h-4 w-4" />
            Product Dashboard
          </Link>
          <h2 className="text-3xl md:text-5xl font-outfit font-black tracking-tight">
            Marketplace Settlement
          </h2>
          <p className="text-indigo-200 font-medium max-w-xl mx-auto">
            Review your order details and authorize atomic settlement using the distributed sharding engine.
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 -mt-12 space-y-8">
        
        <OrderStatus id={id as string} />

        <div className="premium-card space-y-8 border-indigo-100 shadow-indigo-100/50">
          <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
             <div className="bg-indigo-600 p-2 rounded-xl text-white">
                <ShieldCheck className="h-5 w-5" />
             </div>
             <p className="text-sm text-slate-500 font-medium leading-relaxed">
               By clicking below, you authorize the <span className="text-indigo-600 font-bold">Atomic Settlement</span> logic. 
               Funds will be locked and settled via the sharded outbox pipeline.
             </p>
          </div>
          
          <div className="space-y-4">
            <Button
              onClick={() => mutation.mutate()}
              className="w-full h-16 text-xl font-black rounded-2xl bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-200 hover:shadow-indigo-300 transition-all group"
              isLoading={mutation.isPending}
            >
              <div className="flex items-center justify-center gap-3">
                 <CreditCard className="h-6 w-6 group-hover:scale-110 transition-transform" />
                 Process Atomic Payment
              </div>
            </Button>
            
            {mutation.isError && (
               <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-3 text-rose-600 text-xs font-bold animate-in shake-1 duration-300">
                 <div className="bg-rose-500 text-white p-1 rounded-full">
                    <ShieldCheck className="h-3 w-3 rotate-180" />
                 </div>
                 Internal Settlement Failure: {(mutation.error as any)?.message || 'Outbox Shard Inaccessible'}
               </div>
            )}

            {mutation.isSuccess && (
               <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3 text-emerald-600 text-sm font-bold animate-in bounce-in duration-500">
                  <Sparkles className="h-5 w-5 text-emerald-500 animate-pulse" />
                  Payment Initiated successfully. Ledger sync in progress...
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
