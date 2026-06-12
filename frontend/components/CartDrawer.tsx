"use client";

import { useCart } from "@/context/CartContext";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";
import { useRouter } from "next/navigation";

import { useState } from "react";

/**
 * v3.4 Premium Cart Drawer (Slide-over)
 */
export function CartDrawer() {
  const { items, removeItem, updateQuantity, totalPrice, isDrawerOpen, toggleDrawer, clearCart } = useCart();
  const router = useRouter();

  const handleCheckout = () => {
    toggleDrawer();
    router.push("/checkout");
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-[100] transition-opacity duration-500 ${
          isDrawerOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={toggleDrawer}
      />

      {/* Drawer Panel */}
      <div 
        className={`fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-[101] flex flex-col transition-transform duration-500 ease-out border-l border-slate-100 ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-50 p-2.5 rounded-2xl">
              <ShoppingBag className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Shopping Cart</h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                {items.length} {items.length === 1 ? 'Item' : 'Items'} Ready
              </p>
            </div>
          </div>
          <button 
            onClick={toggleDrawer}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400 hover:text-slate-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20 px-4">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100 shadow-inner">
                <ShoppingBag className="w-10 h-10 text-slate-200" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Cart is Empty</h3>
              <p className="text-slate-400 font-medium">Your marketplace journey starts here. Add some items to the cart!</p>
              <Button 
                onClick={toggleDrawer}
                className="mt-8 px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200"
              >
                Go Shopping
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 group animate-in slide-in-from-right-4 duration-300">
                <div className="w-24 h-24 rounded-2xl overflow-hidden border border-slate-100 shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow flex flex-col justify-between py-1">
                  <div>
                    <h4 className="font-bold text-slate-900 leading-tight mb-1 group-hover:text-indigo-600 transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                      Seller: {item.sellerId}
                    </p>
                    <p className="font-black text-indigo-600">
                      ${item.price.toLocaleString()}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl p-1">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-white hover:text-indigo-600 rounded-lg transition-all text-slate-400"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-black text-slate-700">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-white hover:text-indigo-600 rounded-lg transition-all text-slate-400"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-8 bg-slate-50/80 backdrop-blur-md border-t border-slate-100 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">Total Amount</span>
              <span className="text-3xl font-black text-slate-900">
                ${totalPrice.toLocaleString()}
              </span>
            </div>
            
            <button 
              onClick={handleCheckout}
              className="w-full h-16 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-2xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 active:scale-95 group"
            >
              Proceed to Checkout
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
            <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-[0.2em]">
              Secure Atomic Settlement Guaranteed
            </p>
          </div>
        )}
      </div>
    </>
  );
}
