"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ProductGrid } from "@/components/ProductGrid";
import { HeroBanner } from "@/components/HeroBanner";
import { QuickMenu } from "@/components/QuickMenu";
import { CategoryGrid } from "@/components/CategoryGrid";
import { Product } from "@/lib/products";
import { fetchSafe } from "@/lib/api";

/**
 * v5.2 Premium Tech Marketplace Homepage
 * Hardened with fetchSafe for robust discovery.
 */
export default function Home() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") || "";
  
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        // Using fetchSafe for robust JSON/Error handling
        const result = await fetchSafe<{ products: Product[] }>("http://localhost:5000/products?limit=50");
        
        if (result.success && result.data) {
          const productsArray = Array.isArray(result.data.products) ? result.data.products : [];
          setProducts(productsArray);
        } else {
          console.error("[Home] Discovery fetch failed:", result.message);
          setProducts([]);
        }
      } catch (error) {
        console.error("[Home] Crash prevented during fetch:", error);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products based on search query safely
  const filteredProducts = (products || []).filter((product) =>
    product?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product?.category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-50 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col gap-10">
        
        {/* 🚀 Premium Hero Section */}
        <HeroBanner />

        {/* 🖥️ Integrated Discovery Hub */}
        <section className="bg-white rounded-xl p-8 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Quick Navigation</h2>
            <div className="h-1 flex-grow mx-8 bg-slate-50 rounded-full" />
          </div>
          <QuickMenu />
        </section>

        {/* 📦 Structural Categories */}
        <section className="bg-white rounded-xl p-8 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Browse Categories</h2>
            <div className="h-1 flex-grow mx-8 bg-slate-50 rounded-full" />
          </div>
          <CategoryGrid />
        </section>

        {/* 🏷️ Professional Showcase: Daily Discoveries */}
        <section className="mt-4">
          <div className="flex flex-col items-center mb-12">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Daily Discoveries</h2>
            <p className="text-slate-400 font-medium text-sm">Curated tech selection for your professional ecosystem</p>
            <div className="h-1.5 w-20 bg-indigo-600 rounded-full mt-4" />
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-pulse">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="aspect-[3/4] bg-slate-200 rounded-2xl" />
                ))}
            </div>
          ) : (
            <ProductGrid products={filteredProducts} />
          )}
        </section>

      </div>
    </main>
  );
}
