"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, AlertCircle, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";

// Components
import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import { SellerCard, SpecificationSection, DescriptionSection, ReviewSection } from "@/components/product/ProductSections";

/**
 * MASTER PRODUCT DETAIL PAGE (v5.0 Shopee-Level)
 * Implements strict visual hierarchy, 40/60 grid, and sticky mobile CTAs.
 */
export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { addItem } = useCart();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const res = await fetch(`http://localhost:5000/products/${id}`);
        
        if (res.status === 404) {
          setError("Product not available");
          return;
        }

        const data = await res.json();
        if (data.success) {
          setProduct(data.data);
        } else {
          setError(data.message || "Failed to load product");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Network error. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  if (isLoading) return <LoadingSkeleton />;

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <div className="w-20 h-20 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 mb-6 border border-rose-100">
          <AlertCircle size={40} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">
          {error || "Product Not Found"}
        </h2>
        <p className="text-slate-500 mt-2 max-w-md">
          {error === "Product not available" 
            ? "The item you're looking for might have been decommissioned or moved to a different sector."
            : "We encountered a technical disruption while retrieving this listing."}
        </p>
        <Link href="/" className="mt-8 px-10 py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95">
          Return to Marketplace Hub
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-32 relative">
      <div className="max-w-[1248px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Breadcrumb Navigation */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold mb-8 group transition-colors px-2"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Results
        </button>

        {/* MAIN PRODUCT BLOCK: 40/60 Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[42%_58%] gap-8 lg:gap-12 bg-white rounded-[32px] p-4 sm:p-6 lg:p-10 shadow-2xl shadow-slate-200/40 border border-white mb-8">
          {/* LEFT: Gallery (40%) */}
          <section id="gallery-v5">
            <ProductGallery images={product.images || []} name={product.name} />
          </section>

          {/* RIGHT: High-Hierarchy Info (60%) */}
          <section id="info-v5" className="flex flex-col">
            <ProductInfo product={product} />
          </section>
        </div>

        {/* SECONDARY SECTIONS: Vertical Flow (24-32px spacing) */}
        <div className="space-y-8 lg:space-y-10">
          <SellerCard product={product} />
          <SpecificationSection product={product} />
          <DescriptionSection product={product} />
          <ReviewSection product={product} />
        </div>
      </div>

      {/* STICKY MOBILE CTA BAR */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-100 p-4 z-50 flex gap-3 shadow-[0_-10px_30px_rgba(0,0,0,0.08)]">
         <button 
           onClick={() => addItem(product)}
           className="flex-1 bg-indigo-50 border-2 border-indigo-600 text-indigo-700 font-bold py-4 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all"
         >
           <ShoppingCart size={20} />
           Cart
         </button>
         <button 
           onClick={() => { addItem(product); router.push("/checkout"); }}
           className="flex-[2] bg-indigo-600 text-white font-black py-4 rounded-xl shadow-lg shadow-indigo-100 active:scale-95 transition-all"
         >
           Buy Now
         </button>
      </div>
    </main>
  );
}

function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50 p-8 lg:p-12 animate-pulse">
      <div className="max-w-[1248px] mx-auto">
        <div className="w-32 h-6 bg-slate-200 rounded mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-[42%_58%] gap-12 bg-white rounded-[32px] p-10 border border-white">
          <div className="aspect-square bg-slate-100 rounded-2xl" />
          <div className="space-y-6">
            <div className="h-10 bg-slate-200 rounded-lg w-3/4" />
            <div className="h-6 bg-slate-100 rounded-lg w-1/4" />
            <div className="h-24 bg-slate-50 rounded-xl" />
            <div className="h-12 bg-slate-200 rounded-xl w-1/2" />
            <div className="h-32 bg-slate-50 rounded-xl" />
          </div>
        </div>
        <div className="mt-8 space-y-8">
          <div className="h-32 bg-white rounded-2xl border border-slate-100" />
          <div className="h-64 bg-white rounded-2xl border border-slate-100" />
        </div>
      </div>
    </div>
  );
}
