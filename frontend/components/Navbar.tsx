"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { ShoppingBag, ShoppingCart, User, Search, Wallet, Menu, Package } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

/**
 * v3.4 Production-ready Navbar
 */
export function Navbar() {
  const { totalItems, toggleDrawer } = useCart();
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  // ... (keeping existing search logic)
  const [searchValue, setSearchValue] = useState(searchParams.get("q") || "");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      router.push(`/?q=${encodeURIComponent(searchValue.trim())}`);
    } else {
      router.push("/");
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 shadow-sm animate-in fade-in slide-in-from-top-4 duration-700">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="bg-indigo-600 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-100">
            <ShoppingBag className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">
            Marketplace<span className="text-indigo-600">Hub</span>
          </span>
        </Link>

        {/* Search Bar */}
        <div className="flex-grow max-w-2xl hidden md:block">
          <form onSubmit={handleSearch} className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search premium products, sellers, categories..."
              className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </form>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          {user?.role === 'seller' && (
            <Link 
              href="/seller/dashboard"
              className="hidden sm:flex items-center gap-2 px-4 h-11 bg-indigo-50 hover:bg-white border border-indigo-100 rounded-xl transition-all group"
            >
              <Package className="w-4 h-4 text-indigo-500" />
              <span className="text-xs font-black text-indigo-600 tracking-tight">Seller Hub</span>
            </Link>
          )}

          <Link 
            href="/wallet"
            className="hidden sm:flex items-center gap-2 px-4 h-11 bg-slate-50 hover:bg-white border border-slate-100 rounded-xl transition-all group"
          >
            <Wallet className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" />
            <span className="text-xs font-black text-slate-600 group-hover:text-slate-900 tracking-tight">Wallet</span>
          </Link>

          <button 
            onClick={toggleDrawer}
            className="relative p-2.5 hover:bg-slate-50 rounded-xl transition-all group"
          >
            <ShoppingCart className="w-6 h-6 text-slate-600 group-hover:text-indigo-600 transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-black text-white ring-2 ring-white animate-in zoom-in duration-300">
                {totalItems}
              </span>
            )}
          </button>

          {isAuthenticated ? (
            <Link 
              href="/profile"
              className="w-10 h-10 rounded-xl bg-indigo-50 border-2 border-indigo-100 flex items-center justify-center group overflow-hidden hover:border-indigo-500 transition-all"
            >
              <div className="text-indigo-600 font-black text-sm group-hover:scale-110 transition-transform">
                {user?.name.charAt(0)}
              </div>
            </Link>
          ) : (
            <Link 
              href="/login"
              className="px-6 h-11 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all flex items-center justify-center active:scale-95"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
