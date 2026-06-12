"use client";

import React from "react";

/**
 * v3.8 Premium Hero Banner
 * Standardized 16:9 Aspect Ratio / Indigo Theme Compatible
 */
export function HeroBanner() {
  const mainBanner = "https://images.unsplash.com/photo-1607082349566-187342175e2f?q=80&w=1600";
  const subBanner1 = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800";
  const subBanner2 = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 px-2 lg:px-0">
      {/* Left Main Banner (70%) - Enforced 16:9 */}
      <div className="lg:col-span-2 relative group overflow-hidden rounded-md bg-slate-100 aspect-video shadow-sm">
        <img 
          src={mainBanner} 
          alt="Main Promotional Banner" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-102"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Right Stack (30%) - Shared 16:9 Container Logic */}
      <div className="flex flex-col gap-3">
        <div className="relative flex-1 group overflow-hidden rounded-md bg-slate-100 aspect-video shadow-sm">
          <img 
            src={subBanner1} 
            alt="Sub Banner 1" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors pointer-events-none" />
        </div>
        <div className="relative flex-1 group overflow-hidden rounded-md bg-slate-100 aspect-video shadow-sm">
          <img 
            src={subBanner2} 
            alt="Sub Banner 2" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
