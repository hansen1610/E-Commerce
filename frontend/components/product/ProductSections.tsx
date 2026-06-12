"use client";

import { Star, MessageCircle, Store, ChevronRight, User } from "lucide-react";
import { Product } from "@/lib/products";

interface SellerCardProps {
  product: Product;
}

export function SellerCard({ product }: SellerCardProps) {
  const seller = typeof product.sellerId === 'object' ? product.sellerId : { name: product.seller || "Premium Seller", email: "support@marketplace.com" };
  
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-8 mb-8">
      <div className="flex items-center gap-4 pr-8 md:border-r border-slate-100">
        <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
          <Store size={32} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">{seller.name}</h3>
          <p className="text-xs text-emerald-500 font-bold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Online 2 mins ago
          </p>
          <div className="flex gap-2 mt-2">
            <button className="px-3 py-1.5 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-100 flex items-center gap-1 hover:bg-indigo-100 transition-colors">
              <MessageCircle size={14} />
              Chat Now
            </button>
            <button className="px-3 py-1.5 bg-white text-slate-600 text-xs font-bold rounded-lg border border-slate-200 flex items-center gap-1 hover:bg-slate-50 transition-colors">
              <Store size={14} />
              View Shop
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 flex-1 w-full">
        <div className="flex flex-col">
          <span className="text-xs font-bold text-slate-400">Ratings</span>
          <span className="text-indigo-600 font-bold">4.8k</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-bold text-slate-400">Products</span>
          <span className="text-indigo-600 font-bold">124</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-bold text-slate-400">Response Rate</span>
          <span className="text-indigo-600 font-bold">98%</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-bold text-slate-400">Joined</span>
          <span className="text-indigo-600 font-bold">2 Years Ago</span>
        </div>
      </div>
    </div>
  );
}

export function SpecificationSection({ product }: { product: Product }) {
  if (!product.specifications || Object.keys(product.specifications).length === 0) return null;

  return (
    <div className="bg-white rounded-2xl p-6 lg:p-8 border border-slate-100 shadow-sm mb-8">
      <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-6 bg-slate-50 -mx-8 px-8 py-3 border-y border-slate-100">
        Product Specifications
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
        {Object.entries(product.specifications).map(([key, value]) => (
          <div key={key} className="flex border-b border-slate-50 pb-2">
            <span className="w-1/3 text-sm font-bold text-slate-400">{key}</span>
            <span className="flex-1 text-sm font-bold text-slate-700">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DescriptionSection({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-2xl p-6 lg:p-8 border border-slate-100 shadow-sm mb-8">
      <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-6 bg-slate-50 -mx-8 px-8 py-3 border-y border-slate-100">
        Product Description
      </h2>
      <div className="prose prose-slate max-w-none">
        <p className="text-slate-600 leading-relaxed whitespace-pre-line font-medium">
          {product.description || "No detailed description provided for this item."}
        </p>
      </div>
    </div>
  );
}

export function ReviewSection({ product }: { product: Product }) {
  const reviews = product.reviews || [];
  const avg = product.averageRating || 0;

  return (
    <div className="bg-white rounded-2xl p-6 lg:p-8 border border-slate-100 shadow-sm">
      <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-6 bg-slate-50 -mx-8 px-8 py-3 border-y border-slate-100">
        Customer Reviews
      </h2>

      {/* Stats Header */}
      <div className="bg-indigo-50/50 rounded-2xl p-6 border border-indigo-100/50 flex flex-col md:flex-row items-center gap-8 mb-10 text-center md:text-left">
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-black text-indigo-600">{avg}</span>
            <span className="text-indigo-400 font-bold">out of 5</span>
          </div>
          <div className="flex text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} fill={i < Math.floor(avg) ? "currentColor" : "none"} className={i < Math.floor(avg) ? "" : "text-slate-300"} />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap justify-center md:justify-start gap-2">
          {["All", "5 Stars", "4 Stars", "3 Stars", "2 Stars", "1 Star", "With Media"].map((filter) => (
            <button 
              key={filter}
              className={`px-6 py-2 rounded-lg text-sm font-bold border transition-all ${
                filter === "All" ? "bg-white border-indigo-600 text-indigo-600" : "bg-white border-slate-200 text-slate-600 hover:border-indigo-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Review List */}
      <div className="space-y-10">
        {reviews.length > 0 ? (
          reviews.map((review, idx) => (
            <div key={idx} className="flex gap-4 pb-10 border-b border-slate-50 last:border-0">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 flex-shrink-0">
                <User size={20} />
              </div>
              <div className="flex-1">
                <div className="flex flex-col gap-0.5 mb-2">
                  <span className="text-sm font-bold text-slate-900">{review.user}</span>
                  <div className="flex text-amber-500 gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-slate-300"} />
                    ))}
                  </div>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-3">
                  {review.comment}
                </p>
                <span className="text-xs text-slate-400 font-medium italic">
                  {new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 mb-4">
              <MessageCircle size={40} />
            </div>
            <p className="text-slate-500 font-bold text-lg">No reviews yet</p>
            <p className="text-slate-400 text-sm">Be the first to share your experience with this product!</p>
          </div>
        )}
      </div>
    </div>
  );
}
