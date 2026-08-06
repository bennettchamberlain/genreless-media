'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '../../../context/CartContext';

interface ProductDetailProps {
  product: {
    _id: string;
    title: string;
    price: number;
    salePrice?: number | null;
    slug: string;
    images: Array<{
      url: string | null;
      alt: string;
    }>;
    description: string;
    inStock: boolean;
    category?: string | null;
  };
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem, getItemQuantity } = useCart();

  const cartQuantity = getItemQuantity(product._id);
  const displayPrice = product.salePrice || product.price;
  const isOnSale = product.salePrice && product.salePrice < product.price;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        _id: product._id,
        title: product.title,
        price: product.price,
        salePrice: product.salePrice,
        slug: product.slug,
        images: product.images
      });
    }
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 font-['Helvetica']">
      {/* Product Images */}
      <div className="space-y-5">
        {/* Main Image */}
        <div className="relative -rotate-1">
          <div className="aspect-square relative overflow-hidden border-2 border-black shop-hard-shadow bg-[#f2f2ee]">
            {product.images && product.images[selectedImageIndex] && product.images[selectedImageIndex].url && (
              <Image
                src={product.images[selectedImageIndex].url!}
                alt={product.images[selectedImageIndex].alt || product.title}
                fill
                className="object-cover"
              />
            )}
          </div>
          <span className="absolute -top-3 -left-3 bg-black text-[#dadad6] text-[10px] tracking-[0.25em] px-2 py-1 select-none">
            EXHIBIT {String(selectedImageIndex + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Thumbnail Images */}
        {product.images && product.images.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`aspect-square relative overflow-hidden border-2 transition-all ${
                  selectedImageIndex === index
                    ? 'border-[#fe2e2e] rotate-0'
                    : 'border-black/30 hover:border-black grayscale hover:grayscale-0 -rotate-1'
                }`}
              >
                {image.url && (
                  <Image
                    src={image.url!}
                    alt={image.alt || product.title}
                    fill
                    className="object-cover"
                  />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-7">
        {/* Breadcrumb */}
        <nav className="text-[10px] tracking-[0.3em] uppercase text-black/50">
          <a href="/products" className="hover:text-[#fe2e2e] hover:underline">
            The Store
          </a>
          <span className="mx-2">→</span>
          {product.category && (
            <>
              <span>{product.category}</span>
              <span className="mx-2">→</span>
            </>
          )}
          <span className="text-black">{product.title}</span>
        </nav>

        {/* Title */}
        <h1 className="text-4xl lg:text-6xl font-bold uppercase leading-[0.9] text-black -rotate-[0.5deg]">
          {product.title}
        </h1>

        {/* Price */}
        <div className="flex items-baseline gap-3 border-y-2 border-black py-4">
          {isOnSale && (
            <span className="text-lg text-black/40 line-through">
              ${product.price.toFixed(2)}
            </span>
          )}
          <span className={`text-3xl font-bold ${isOnSale ? 'text-[#fe2e2e]' : 'text-black'}`}>
            ${displayPrice.toFixed(2)}
          </span>
          {isOnSale && (
            <span className="bg-[#fe2e2e] text-white text-[10px] tracking-[0.25em] px-3 py-1.5 -rotate-2">
              SALE&thinsp;!
            </span>
          )}
          <span className="ml-auto text-[10px] tracking-[0.25em] text-black/40 uppercase">
            one of few
          </span>
        </div>

        {/* Stock Status */}
        <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase">
          <div className={`w-2.5 h-2.5 ${product.inStock ? 'bg-[#0052ff]' : 'bg-[#fe2e2e]'}`} />
          <span className="text-black/70">
            {product.inStock ? 'present + accounted for' : 'vanished (out of stock)'}
          </span>
        </div>

        {/* Description */}
        <div className="border-l-2 border-black pl-5">
          <p className="text-black/75 leading-relaxed italic">
            {product.description}
          </p>
        </div>

        {/* Add to Cart Section */}
        {product.inStock && (
          <div className="space-y-5">
            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <label className="text-[10px] tracking-[0.3em] uppercase text-black/60">
                Quantity
              </label>
              <div className="flex items-center border-2 border-black bg-[#f2f2ee]">
                <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                  className="w-10 h-10 flex items-center justify-center border-r-2 border-black hover:bg-black hover:text-[#dadad6] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-black transition-colors"
                >
                  −
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center border-l-2 border-black hover:bg-black hover:text-[#dadad6] transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart / Checkout Button */}
            {cartQuantity > 0 ? (
              <a
                href="/checkout"
                className="block w-full bg-[#0052ff] text-white py-4 px-6 border-2 border-black shop-hard-shadow text-center uppercase tracking-[0.25em] text-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
              >
                Checkout ({cartQuantity} in cart)
              </a>
            ) : (
              <button
                onClick={handleAddToCart}
                className="w-full bg-black text-[#dadad6] py-4 px-6 border-2 border-black shop-hard-shadow-red uppercase tracking-[0.25em] text-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
              >
                Add to Cart
              </button>
            )}
          </div>
        )}

        {/* Out of Stock Message */}
        {!product.inStock && (
          <div className="border-2 border-dashed border-black/50 p-5 -rotate-1">
            <p className="text-black/60 text-center italic text-sm">
              this object has left the building. it may return; objects usually do.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
