"use client";

import Link from "next/link";

/**
 * v3.1 Empty Landing for Order Collection
 */
export default function OrderCollection() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <h2 className="text-2xl font-bold">Orders Collection</h2>
      <p className="text-slate-400">Please provide a valid Order ID in the URL segment.</p>
      <Link href="/" className="text-emerald-400 hover:underline">Go Home</Link>
    </div>
  );
}
