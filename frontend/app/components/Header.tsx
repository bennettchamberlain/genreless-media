'use client';

import Link from "next/link";
import CartIndicator from "./CartIndicator";

export default function Header() {
  return (
    <header 
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-16 flex items-center transition-all duration-500 font-['Helvetica'] bg-[#dadad6]"
    >
      <div className="w-full pl-4 pr-4 relative z-[60]">
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col lg:basis-3/6 lg:max-w-[50%] ">
            {/* Empty for spacing */}
          </div>

          <div className="flex flex-col lg:basis-1/6 px-2">
            <div className="flex-1" />
          </div>

          <div className="flex flex-col lg:basis-1/6 px-2">
            <div className="flex-1" />
            <Link 
              href="/archive" 
              className="pointer-events-auto text-s hover:text-[#fe2e2e] hover:underline text-right text-black relative z-[70] cursor-pointer"
            >
              Archive
            </Link>
          </div>

          <div className="flex flex-col lg:basis-1/6 px-2">
            <div className="flex-1" />
            <Link 
              href="/products" 
              className="pointer-events-auto text-s hover:text-[#fe2e2e] hover:underline text-right text-black relative z-[70] cursor-pointer"
            >
              Shop
              <CartIndicator />
            </Link>
          </div>

          <div className="flex flex-col lg:basis-1/6 px-2">
            <div className="flex-1" />
            <Link 
              href="/info" 
              className="pointer-events-auto text-s hover:text-[#fe2e2e] hover:underline text-right text-black relative z-[70] cursor-pointer"
            >
              Info
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
