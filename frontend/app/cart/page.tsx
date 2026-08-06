'use client';

import Image from 'next/image';
import { useCart } from '../context/CartContext';
import Footer from '../components/Footer';

export default function CartPage() {
  const { state, removeItem, updateQuantity, clearCart } = useCart();

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-[#dadad6] pt-20 font-['Helvetica']">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center border-2 border-dashed border-black/40 py-20 px-6 -rotate-[0.5deg]">
            <h1 className="text-5xl font-bold uppercase text-black mb-4">
              Your Cart
            </h1>
            <p className="text-black/60 italic mb-10">
              currently holding nothing. a cart with no objects is just a wish.
            </p>
            <a
              href="/products"
              className="inline-block bg-black text-[#dadad6] px-8 py-3 border-2 border-black shop-hard-shadow-red uppercase tracking-[0.25em] text-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              Go Find Objects
            </a>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#dadad6] pt-20 font-['Helvetica']">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-[10px] tracking-[0.4em] uppercase text-black/50 mb-2">
          Manifest of Acquisitions
        </p>
        <h1 className="text-6xl font-bold uppercase text-black mb-10 -rotate-1">
          Your Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-[#f2f2ee] border-2 border-black shop-hard-shadow p-6">
              <h2 className="text-xs tracking-[0.3em] uppercase text-black/60 border-b-2 border-black pb-3 mb-2">
                Contents ({state.items.length})
              </h2>

              {state.items.map((item, i) => (
                <div key={item._id} className="flex items-center gap-4 py-5 border-b border-black/20 last:border-b-0">
                  <span className="text-[10px] tracking-[0.2em] text-black/40 w-6 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Product Image */}
                  <div className="w-20 h-20 relative flex-shrink-0 border-2 border-black -rotate-1">
                    {item.images && item.images[0] && item.images[0].url && (
                      <Image
                        src={item.images[0].url}
                        alt={item.images[0].alt || item.title}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold uppercase text-black truncate">{item.title}</h3>
                    <p className="text-sm text-black/60">
                      ${(item.salePrice || item.price).toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center border-2 border-black">
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center border-r-2 border-black hover:bg-black hover:text-[#dadad6] transition-colors"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center border-l-2 border-black hover:bg-black hover:text-[#dadad6] transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeItem(item._id)}
                    className="text-[#fe2e2e] hover:bg-[#fe2e2e] hover:text-white text-[10px] tracking-[0.2em] uppercase px-2 py-1 transition-colors"
                  >
                    Banish
                  </button>
                </div>
              ))}

              {/* Clear Cart Button */}
              <div className="mt-6 pt-5 border-t-2 border-black">
                <button
                  onClick={clearCart}
                  className="text-black/40 hover:text-[#fe2e2e] text-[10px] tracking-[0.25em] uppercase underline-offset-4 hover:underline"
                >
                  Empty everything / start over
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-black text-[#dadad6] border-2 border-black shop-hard-shadow-red p-6 sticky top-24 rotate-1">
              <h2 className="text-xs tracking-[0.3em] uppercase border-b border-[#dadad6]/30 pb-3 mb-5">
                The Reckoning
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#dadad6]/70">Subtotal</span>
                  <span>${state.total.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#dadad6]/70">Shipping</span>
                  <span className="italic">free, like the wind</span>
                </div>

                <div className="border-t border-[#dadad6]/30 pt-4">
                  <div className="flex justify-between font-bold text-lg">
                    <span className="uppercase tracking-[0.15em]">Total</span>
                    <span>${state.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <a
                href="/checkout"
                className="block w-full bg-[#fe2e2e] text-white py-3 border-2 border-[#fe2e2e] mt-8 uppercase tracking-[0.25em] text-sm text-center hover:bg-transparent hover:text-[#fe2e2e] transition-colors"
              >
                Proceed →
              </a>

              <a
                href="/products"
                className="block text-center text-[#dadad6]/60 hover:text-[#dadad6] mt-4 text-[10px] tracking-[0.25em] uppercase hover:underline underline-offset-4"
              >
                ← keep wandering
              </a>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
