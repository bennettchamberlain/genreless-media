'use client';

import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { loadStripe } from '@stripe/stripe-js';
import { stripePublishableKey } from '../../env';
import Footer from '../components/Footer';

export default function CheckoutPage() {
  const { state } = useCart();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const redirectToCheckout = async () => {
      if (state.items.length === 0) {
        setError('Your cart is empty');
        setIsLoading(false);
        return;
      }

      try {
        // Create checkout session
        const response = await fetch('/api/create-checkout-session', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            items: state.items,
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to create checkout session');
        }

        const { sessionId } = await response.json();

        // Load Stripe and redirect to checkout
        if (!stripePublishableKey) {
          throw new Error('Stripe publishable key is not configured');
        }
        const stripe = await loadStripe(stripePublishableKey);
        if (!stripe) {
          throw new Error('Failed to load Stripe');
        }

        const { error } = await stripe.redirectToCheckout({
          sessionId,
        });

        if (error) {
          throw error;
        }
      } catch (err) {
        console.error('Checkout error:', err);
        setError(err instanceof Error ? err.message : 'An error occurred during checkout');
        setIsLoading(false);
      }
    };

    redirectToCheckout();
  }, [state.items]);

  if (error) {
    return (
      <div className="min-h-screen bg-[#dadad6] pt-20 font-['Helvetica']">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center border-2 border-[#fe2e2e] shop-hard-shadow-red bg-[#f2f2ee] py-16 px-6 -rotate-[0.5deg]">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#fe2e2e] mb-3">
              Something Went Sideways
            </p>
            <h1 className="text-5xl font-bold uppercase text-black mb-4">
              Checkout Error
            </h1>
            <p className="text-black/70 italic mb-10">{error}</p>
            <a
              href="/cart"
              className="inline-block bg-black text-[#dadad6] px-8 py-3 border-2 border-black uppercase tracking-[0.25em] text-sm hover:bg-[#fe2e2e] hover:border-[#fe2e2e] hover:text-white transition-colors"
            >
              Return to Cart
            </a>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#dadad6] pt-20 font-['Helvetica']">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center py-16">
          <p className="text-[10px] tracking-[0.4em] uppercase text-black/50 mb-3">
            The Threshold
          </p>
          <h1 className="text-5xl font-bold uppercase text-black mb-4 -rotate-1">
            Crossing Over…
          </h1>
          <p className="text-black/60 italic mb-12">
            hold still. we are ferrying you to the secure checkout.
          </p>
          <div className="shop-spin-slow h-12 w-12 border-2 border-black bg-[#fe2e2e] mx-auto shop-hard-shadow"></div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
