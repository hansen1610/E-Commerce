import WalletCard from "@/components/WalletCard";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * v3.1 Public Wallet Registry
 */
export default function WalletPage() {
  return (
    <div className="max-w-2xl mx-auto p-10 space-y-12 min-h-screen flex flex-col justify-center">
      <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors">
        <ArrowLeft className="h-4 w-4" />
        Return to Dashboard
      </Link>

      <div className="space-y-6">
        <div>
          <h1 className="text-4xl font-extrabold font-outfit">Distributed Ledger</h1>
          <p className="text-slate-400 mt-2">Verified balances across all application shards.</p>
        </div>
        
        <WalletCard />
        
        <div className="p-8 border-2 border-dashed border-slate-800 rounded-3xl flex flex-col items-center justify-center text-slate-600 gap-4">
           <p className="text-sm font-mono uppercase tracking-widest">Transaction History (Cold Storage)</p>
           <div className="w-12 h-12 rounded-full border-2 border-slate-800 animate-spin border-t-emerald-500" />
        </div>
      </div>
    </div>
  );
}
