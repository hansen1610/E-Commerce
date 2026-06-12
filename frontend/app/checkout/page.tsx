"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { 
  MapPin, 
  CreditCard, 
  ShoppingBag, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  ArrowLeft,
  Wallet
} from "lucide-react";
import { fetchSafe } from "@/lib/api";

interface Address {
  _id: string;
  label: string;
  receiverName: string;
  phone: string;
  fullAddress: string;
  postalCode: string;
  isDefault: boolean;
}

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { token } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [walletBalance, setWalletBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      router.push("/login?redirect=/checkout");
      return;
    }

    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError("");

        // 1. Fetch Addresses
        const addrResult = await fetchSafe<{ addresses: Address[] }>("http://localhost:5000/addresses", {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (addrResult.success && addrResult.data) {
          setAddresses(addrResult.data.addresses);
          const defaultAddr = addrResult.data.addresses.find((a) => a.isDefault);
          if (defaultAddr) setSelectedAddressId(defaultAddr._id);
        } else {
            console.warn("[Checkout] Address fetch failed:", addrResult.message);
        }

        // 2. Fetch Wallet
        const walletResult = await fetchSafe<{ balance: number }>("http://localhost:5000/wallet", {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (walletResult.success && walletResult.data) {
          setWalletBalance(walletResult.data.balance);
        } else {
            console.warn("[Checkout] Wallet fetch failed:", walletResult.message);
        }
      } catch (err) {
        console.error("[Checkout] Initialization failed", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [token, router]);

  if (items.length === 0 && !isProcessing) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-100">
           <ShoppingBag className="w-10 h-10 text-slate-300" />
        </div>
        <h1 className="text-3xl font-black text-slate-800 tracking-tight mb-2">Cart is Empty</h1>
        <p className="text-slate-500 font-medium max-w-xs mb-8">Add some tech gear before proceeding to checkout.</p>
        <button 
          onClick={() => router.push("/")}
          className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      setError("Please select a shipping address");
      return;
    }

    if (walletBalance < totalPrice) {
      setError("Insufficient wallet balance for this transaction");
      return;
    }

    setIsProcessing(true);
    setError("");

    try {
      // 1. Create Order
      const orderResult = await fetchSafe<{ orderId: string }>("http://localhost:5000/orders", {
        method: "POST",
        body: JSON.stringify({
          items: items.map(i => ({
            productId: i.id, // Standardized mapping
            quantity: i.quantity,
            price: i.price,
            sellerId: i.sellerId
          })),
          totalPrice
        }),
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!orderResult.success || !orderResult.data) {
          throw new Error(orderResult.message || "Order creation failed");
      }

      const orderId = orderResult.data.orderId;

      // 2. Pay Order
      const payResult = await fetchSafe(`http://localhost:5000/orders/${orderId}/pay`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!payResult.success) {
          throw new Error(payResult.message || "Payment failed");
      }

      // 3. Clear Cart & Redirect
      clearCart();
      router.push(`/orders/${orderId}`);
    } catch (err: any) {
      setError(err.message);
      setIsProcessing(false);
    }
  };

  const selectedAddress = addresses.find(a => a._id === selectedAddressId);

  if (isLoading) return <div className="min-h-screen flex items-center justify-center bg-slate-50"><Loader2 className="w-10 h-10 text-indigo-600 animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <button 
            onClick={() => router.back()}
            className="p-3 bg-white rounded-2xl border border-slate-100 text-slate-400 hover:text-indigo-600 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Checkout</h1>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mt-1">Finalizing your trade request</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            {/* Step 1: Address */}
            <div className={`bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden transition-all ${step === 1 ? 'ring-2 ring-indigo-500/20 shadow-xl' : ''}`}>
              <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-2xl ${step >= 1 ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-300'}`}>
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900">Shipping Address</h3>
                </div>
                {step > 1 && (
                  <button onClick={() => setStep(1)} className="text-indigo-600 font-black text-xs uppercase tracking-widest">Change</button>
                )}
              </div>
              
              <div className="p-8">
                {step === 1 ? (
                  <div className="space-y-4">
                    {addresses.length === 0 ? (
                      <div className="p-10 text-center border-2 border-dashed border-slate-100 rounded-3xl">
                        <p className="text-slate-400 font-bold mb-4">No addresses found</p>
                        <button 
                          onClick={() => router.push("/profile/addresses")}
                          className="px-6 py-3 bg-indigo-50 text-indigo-600 rounded-xl font-black text-xs uppercase tracking-widest"
                        >
                          Add Address
                        </button>
                      </div>
                    ) : (
                      addresses.map((addr) => (
                        <button
                          key={addr._id} // Using backend ID as key
                          onClick={() => {
                            setSelectedAddressId(addr._id);
                            setStep(2);
                          }}
                          className={`w-full text-left p-6 rounded-3xl border-2 transition-all group ${
                            selectedAddressId === addr._id ? 'border-indigo-600 bg-indigo-50/30' : 'border-slate-50 hover:border-indigo-100'
                          }`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-black text-slate-900 capitalize">{addr.label}</span>
                            {addr.isDefault && <span className="text-[10px] font-black text-indigo-600 bg-indigo-100 px-2 py-1 rounded-md uppercase">Default</span>}
                          </div>
                          <p className="text-sm font-bold text-slate-600 mb-1">{addr.receiverName} • {addr.phone}</p>
                          <p className="text-sm text-slate-400 font-medium">{addr.fullAddress}</p>
                        </button>
                      ))
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    <div>
                      <p className="font-bold text-slate-900">{selectedAddress?.receiverName}</p>
                      <p className="text-sm text-slate-400 font-medium line-clamp-1">{selectedAddress?.fullAddress}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Step 2: Summary */}
            <div className={`bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden transition-all ${step === 2 ? 'ring-2 ring-indigo-500/20 shadow-xl' : ''}`}>
              <div className="p-8 border-b border-slate-50 flex items-center gap-4">
                <div className={`p-3 rounded-2xl ${step >= 2 ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-300'}`}>
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-black text-slate-900">Order Summary</h3>
              </div>
              
              <div className="p-8">
                {step === 2 ? (
                  <div className="space-y-6">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover border border-slate-100" />
                        <div className="flex-grow">
                          <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                          <p className="text-xs text-slate-400 font-bold mb-1">QTY: {item.quantity}</p>
                          <p className="font-black text-indigo-600 text-sm">${item.price.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                    <button 
                      onClick={() => setStep(3)}
                      className="w-full h-14 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-2 mt-4"
                    >
                      Confirm Items <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : step > 2 ? (
                  <p className="text-slate-400 font-bold text-sm">{items.length} items verified</p>
                ) : (
                  <p className="text-slate-300 font-bold text-sm italic">Pending shipping verification</p>
                )}
              </div>
            </div>

            {/* Step 3: Payment */}
            <div className={`bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden transition-all ${step === 3 ? 'ring-2 ring-indigo-500/20 shadow-xl' : ''}`}>
              <div className="p-8 border-b border-slate-50 flex items-center gap-4">
                <div className={`p-3 rounded-2xl ${step >= 3 ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-300'}`}>
                  <CreditCard className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-black text-slate-900">Payment Selection</h3>
              </div>
              
              <div className="p-8">
                {step === 3 ? (
                  <div className="space-y-6">
                    <div className="p-8 bg-slate-900 rounded-[2rem] text-white relative overflow-hidden group">
                      <div className="relative z-10">
                        <p className="text-xs font-bold text-slate-400 mb-1">Available Balance</p>
                        <div className="flex items-center justify-between">
                          <h4 className="text-3xl font-black tracking-tight">${walletBalance.toLocaleString()}</h4>
                          <button 
                            onClick={async () => {
                            const res = await fetchSafe<{ balance: number }>("http://localhost:5000/wallet/top-up", {
                                method: "POST",
                                body: JSON.stringify({ amount: 5000 }),
                                headers: { Authorization: `Bearer ${token}` }
                              });
                              if (res.success && res.data) setWalletBalance(res.data.balance);
                            }}
                            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-[10px] font-black uppercase rounded-xl transition-all"
                          >
                            Add Test Funds (+$5k)
                          </button>
                        </div>
                      </div>
                    </div>

                    {walletBalance < totalPrice && (
                      <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 text-rose-500" />
                        <p className="text-xs font-bold text-rose-600">Insufficient balance ($-{Math.round(totalPrice - walletBalance).toLocaleString()} short)</p>
                      </div>
                    )}

                    <div className="p-6 rounded-2xl border-2 border-indigo-600 bg-indigo-50 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full border-4 border-indigo-600 bg-white" />
                        <span className="font-bold text-slate-900">Marketplace Wallet Settlement</span>
                      </div>
                      <span className="text-xs font-black text-indigo-600 uppercase tracking-widest">Selected</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-slate-300 font-bold text-sm italic">Pending order verification</p>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl p-8 sticky top-32">
              <h3 className="text-xl font-black text-slate-900 mb-8 tracking-tight">Order Execution</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm font-bold">
                  <span className="text-slate-400 uppercase tracking-widest">Subtotal</span>
                  <span className="text-slate-900">${totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold pt-4 border-t border-slate-50">
                  <span className="text-slate-400 font-black uppercase tracking-widest text-xs">Final Amount</span>
                  <span className="text-3xl font-black text-indigo-600">${totalPrice.toLocaleString()}</span>
                </div>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-rose-50 text-rose-600 text-xs font-bold rounded-2xl border border-rose-100 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <button 
                onClick={handlePlaceOrder}
                disabled={step < 3 || isProcessing || walletBalance < totalPrice}
                className={`w-full h-16 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 ${
                  step < 3 || isProcessing || walletBalance < totalPrice
                    ? 'bg-slate-100 text-slate-300 cursor-not-allowed'
                    : 'bg-indigo-600 text-white shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-1 active:scale-95'
                }`}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Executing...
                  </>
                ) : (
                  <>
                    Place Order
                    <ChevronRight className="w-6 h-6" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
