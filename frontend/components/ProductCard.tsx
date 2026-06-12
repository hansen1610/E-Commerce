"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/products";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

/**
 * v3.9 Premium Tech Marketplace Card
 * Synchronized with Backend & Navigation enabled
 */
export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const router = useRouter();

  const handleNavigate = () => {
    router.push(`/products/${product._id || product.id}`);
  };

  const productImage = product.image || (product.images && product.images[0]) || "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop";
  const sellerName = product.sellerId?.name || product.seller || "Premium Seller";

  return (
    <div 
      onClick={handleNavigate}
      className="group relative flex flex-col h-full bg-white border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50/50 transition-all duration-500 cursor-pointer rounded-md overflow-hidden hover:-translate-y-1 active:scale-[0.98]"
    >
      {/* Aspect Square Image */}
      <div className="relative aspect-square w-full bg-slate-50">
        <img
          src={productImage}
          alt={product.name}
          className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-95"
          loading="lazy"
        />
        {/* Premium Badge */}
        <div className="absolute top-2 left-2">
          <div className="bg-indigo-600 text-white text-[10px] font-black px-2 py-0.5 rounded shadow-sm uppercase tracking-widest">
            New
          </div>
        </div>
      </div>

      {/* Product Details - Clean & Professional */}
      <div className="p-4 flex flex-col flex-grow bg-white">
        <h3 className="text-sm text-slate-800 leading-snug line-clamp-2 h-10 mb-2 font-semibold group-hover:text-indigo-600 transition-colors tracking-tight">
          {product.name}
        </h3>

        <div className="mt-auto">
          <div className="flex items-baseline gap-1">
            <span className="text-xs font-black text-indigo-600">$</span>
            <span className="text-xl font-black text-indigo-600 leading-none tracking-tighter">
              {product.price.toLocaleString(undefined, { minimumFractionDigits: 0 })}
            </span>
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-50">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider truncate max-w-[80px]">
              {sellerName}
            </span>
            <div className="bg-indigo-50 text-indigo-600 text-[9px] font-black px-1.5 py-0.5 rounded uppercase">
              Verified
            </div>
          </div>
        </div>

        <button 
          onClick={(e) => {
            e.stopPropagation();
            addItem(product);
          }}
          className="absolute bottom-4 right-4 h-10 w-10 rounded-full bg-white border border-indigo-100 text-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-100/50 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 hover:bg-indigo-600 hover:text-white"
        >
          <ShoppingCart className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
