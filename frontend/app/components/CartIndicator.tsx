'use client';

import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';

export default function CartIndicator() {
  const { state } = useCart();
  const [mounted, setMounted] = useState(false);
  const itemCount = state.items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || itemCount === 0) return null;

  return (
    <div className="absolute -top-2 -right-4 bg-[#fe2e2e] text-white text-xs h-5 w-5 flex items-center justify-center rotate-6">
      {itemCount}
    </div>
  );
}
