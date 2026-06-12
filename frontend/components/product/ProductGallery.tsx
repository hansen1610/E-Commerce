"use client";

import { useState } from "react";
import { X, Maximize2 } from "lucide-react";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const displayImages = images.length > 0 ? images : ["https://via.placeholder.com/800?text=No+Image"];

  // Handle ESC key for modal
  if (typeof window !== "undefined") {
    window.onkeydown = (e) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
  }

  return (
    <div className="space-y-4">
      {/* Main Image Container */}
      <div 
        className="relative aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 group cursor-zoom-in"
        onClick={() => setIsModalOpen(true)}
      >
        <img 
          src={displayImages[activeIdx]} 
          alt={`${name} - Main View`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          <Maximize2 className="w-5 h-5 text-slate-600" />
        </div>
      </div>

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {displayImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                activeIdx === idx ? "border-indigo-600 ring-2 ring-indigo-50" : "border-transparent hover:border-slate-200"
              }`}
              aria-label={`View thumbnail ${idx + 1}`}
            >
              <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-md flex items-center justify-center p-4 lg:p-12 animate-in fade-in duration-300">
          <button 
            onClick={() => setIsModalOpen(false)}
            className="absolute top-8 right-8 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-[110]"
            aria-label="Close modal"
          >
            <X size={32} />
          </button>
          
          <div className="relative max-w-5xl w-full aspect-square md:aspect-auto md:h-[85vh] bg-black/20 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={displayImages[activeIdx]} 
              alt={name}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Modal Thumbnails */}
          <div className="absolute bottom-12 left-0 right-0 flex justify-center gap-4">
            {displayImages.map((img, idx) => (
              <button
                key={`modal-${idx}`}
                onClick={() => setActiveIdx(idx)}
                className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                  activeIdx === idx ? "border-white scale-110" : "border-white/20 hover:border-white/50"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
