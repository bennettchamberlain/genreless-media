'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: {
    _id: string;
    title: string;
    price: number;
    salePrice?: number;
    slug: string;
    images: Array<{
      url: string;
      alt: string;
    }>;
    description: string;
    inStock: boolean;
  };
  index?: number;
}

const TILTS = ['-rotate-1', 'rotate-1', 'rotate-[1.5deg]', '-rotate-[1.5deg]'];

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem, getItemQuantity } = useCart();
  const quantity = getItemQuantity(product._id);

  const handleAddToCart = () => {
    addItem({
      _id: product._id,
      title: product.title,
      price: product.price,
      salePrice: product.salePrice,
      slug: product.slug,
      images: product.images
    });
  };

  const displayPrice = product.salePrice || product.price;
  const isOnSale = product.salePrice && product.salePrice < product.price;
  const tilt = TILTS[index % TILTS.length];

  return (
    <div
      className={`group relative bg-[#f2f2ee] border-2 border-black shop-hard-shadow ${tilt} hover:rotate-0 hover:-translate-y-1 transition-transform duration-300 font-['Helvetica']`}
    >
      {/* Index marker */}
      <span className="absolute -top-3 -left-3 z-10 bg-black text-[#dadad6] text-[10px] tracking-[0.2em] px-2 py-1 select-none">
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* Product Image - Clickable Link */}
      <Link href={`/product/${product.slug}`} className="block">
        <div className="aspect-square relative overflow-hidden border-b-2 border-black">
          {product.images && product.images[0] && product.images[0].url && (
            <Image
              src={product.images[0].url}
              alt={product.images[0].alt || product.title}
              fill
              className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500"
            />
          )}

          {/* Sale Badge */}
          {isOnSale && (
            <div className="absolute top-0 right-0 bg-[#fe2e2e] text-white text-[10px] tracking-[0.25em] px-3 py-1.5 -rotate-2 origin-top-right">
              SALE&thinsp;!
            </div>
          )}

          {/* Out of Stock Badge */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-[#dadad6] italic tracking-[0.3em] text-sm border border-[#dadad6] px-4 py-2 -rotate-3">
                GONE
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-4">
        <Link href={`/product/${product.slug}`} className="block">
          <h3 className="text-lg font-bold uppercase leading-tight text-black mb-2 line-clamp-2 group-hover:italic transition-all">
            {product.title}
          </h3>
        </Link>

        <p className="text-xs text-black/60 mb-3 line-clamp-2 leading-snug">
          {product.description}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4 border-t border-black/20 pt-3">
          {isOnSale && (
            <span className="text-xs text-black/40 line-through">
              ${product.price.toFixed(2)}
            </span>
          )}
          <span className={`text-xl font-bold ${isOnSale ? 'text-[#fe2e2e]' : 'text-black'}`}>
            ${displayPrice.toFixed(2)}
          </span>
          <span className="ml-auto text-[10px] tracking-[0.2em] text-black/40">USD</span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`w-full py-2.5 px-4 border-2 border-black text-sm uppercase tracking-[0.2em] transition-colors duration-200 ${
            product.inStock
              ? 'bg-black text-[#dadad6] hover:bg-[#fe2e2e] hover:border-[#fe2e2e] hover:text-white'
              : 'bg-transparent text-black/30 border-black/30 cursor-not-allowed line-through'
          }`}
        >
          {quantity > 0 ? `In Cart (${quantity})` : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
