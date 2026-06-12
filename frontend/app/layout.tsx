"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import "./globals.css";
import { Inter, Outfit } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { CartDrawer } from "@/components/CartDrawer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-inter bg-slate-100 text-slate-900 min-h-screen flex flex-col uppercase-none">
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <CartDrawer />
            
            <main className="flex-grow">
              <QueryClientProvider client={queryClient}>
                {children}
              </QueryClientProvider>
            </main>
          </CartProvider>
        </AuthProvider>

        <footer className="py-12 px-6 border-t border-slate-200 bg-white/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-sm text-slate-400 font-mono tracking-tighter uppercase">
              System: Sharded-v1.3.2 // Node: Atomic-Mainnet-01
            </div>
            <div className="flex gap-4 text-xs font-semibold text-slate-500 uppercase tracking-widest">
              <span>Secure Settlement</span>
              <span>Distributed Ledger</span>
              <span>Real-time Sync</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
