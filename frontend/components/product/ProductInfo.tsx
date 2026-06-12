"use client";

import { useState } from "react";
import { Star, ShoppingCart, Zap, Heart, Share2, Plus, Minus } from "lucide-react";
import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

interface ProductInfoProps {
  product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const { addItem } = useCart();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [selectedVariations, setSelectedVariations] = useState<Record<string, string>>({});

  const handleBuyNow = () => {
    // Add to cart and redirect to checkout
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    router.push("/checkout");
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
        addItem(product);
    }
  };

  const isVariationSelected = (type: string, option: string) => selectedVariations[type] === option;

  return (
    <div className="flex flex-col h-full">
      {/* 1. PRODUCT NAME */}
      <h1 className="text-2xl font-bold text-slate-900 leading-tight mb-3">
        {product.name}
      </h1>

      {/* 2. RATING */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center gap-1 border-r border-slate-200 pr-4">
          <span className="text-indigo-600 font-bold underline underline-offset-4 decoration-2">
            {product.averageRating || "0.0"}
          </span>
          <div className="flex items-center text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={14} 
                fill={i < Math.floor(product.averageRating || 0) ? "currentColor" : "none"} 
                className={i < Math.floor(product.averageRating || 0) ? "" : "text-slate-300"}
              />
            ))}
          </div>
        </div>
        <div className="text-slate-500 font-medium text-sm">
          <span className="text-slate-900 font-bold border-b border-slate-900 mr-1">{product.reviews?.length || 0}</span>
          Ratings
        </div>
      </div>

      {/* 3. PRICE (MOST DOMINANT) */}
      <div className="bg-slate-50 rounded-xl p-4 lg:p-6 mb-8 border border-slate-100/50">
        <div className="flex items-baseline gap-2">
          <span className="text-indigo-600 font-bold text-xl">$</span>
          <span className="text-4xl lg:text-5xl font-black text-indigo-600 tracking-tighter">
            {product.price.toLocaleString()}
          </span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
            Lowest Price Guaranteed
          </span>
        </div>
      </div>

      {/* 4. VARIATIONS */}
      {product.variations && product.variations.length > 0 && (
        <div className="space-y-6 mb-8">
          {product.variations.map((v) => (
            <div key={v.type} className="flex flex-col gap-3">
              <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">{v.type}</span>
              <div className="flex flex-wrap gap-2">
                {v.options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSelectedVariations(prev => ({ ...prev, [v.type]: opt }))}
                    className={`px-5 py-2 text-sm font-bold rounded-lg border-2 transition-all ${
                      isVariationSelected(v.type, opt)
                        ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-50"
                        : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 5. QUANTITY */}
      <div className="flex items-center gap-6 mb-10 pb-10 border-b border-slate-100">
        <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Quantity</span>
        <div className="flex items-center bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <button 
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="p-3 hover:bg-slate-50 text-slate-500 transition-colors border-r"
            aria-label="Decrease quantity"
          >
            <Minus size={18} />
          </button>
          <span className="w-12 text-center font-bold text-slate-900">{quantity}</span>
          <button 
            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
            className="p-3 hover:bg-slate-50 text-slate-500 transition-colors border-l"
            aria-label="Increase quantity"
          >
            <Plus size={18} />
          </button>
        </div>
        <span className="text-sm font-medium text-slate-400">
          {product.stock} pieces available
        </span>
      </div>

      {/* 6. CTA BUTTONS */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <button
          onClick={handleAddToCart}
          className="flex-1 flex items-center justify-center gap-3 py-4 px-6 border-2 border-indigo-600 bg-indigo-50 text-indigo-700 font-bold rounded-xl hover:bg-indigo-100 transition-all active:scale-[0.98]"
        >
          <ShoppingCart size={20} />
          Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          className="flex-[1.5] flex items-center justify-center gap-3 py-4 px-6 bg-indigo-600 text-white font-black rounded-xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-[0.98]"
        >
          <Zap size={20} fill="currentColor" />
          Buy Now
        </button>
      </div>

      {/* 7. SECONDARY ACTIONS */}
      <div className="flex gap-6 mt-auto py-6 border-t border-slate-50">
        <button className="flex items-center gap-2 text-slate-400 hover:text-rose-500 font-bold text-sm transition-colors group">
          <Heart size={20} className="group-hover:fill-rose-500 transition-all" />
          Favorite (1.2k)
        </button>
        <button className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 font-bold text-sm transition-colors">
          <Share2 size={20} />
          Share
        </button>
      </div>
    </div>
  );
}
