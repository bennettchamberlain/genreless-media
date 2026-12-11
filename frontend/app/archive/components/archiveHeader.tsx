'use client';

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CartIndicator from "../../components/CartIndicator";

export default function ArchiveHeader() {
  const pathname = usePathname();

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center transition-all duration-500 font-['Helvetica'] bg-[#0d0d0d]"
    >
      {/* Logo in top-left corner */}
      <div className="fixed top-5 left-4 z-[200] h-10 w-16 md:h-12 md:w-50">
        <Link href="/" className="relative block h-full w-full">
          <Image
            src="/images/genrelogo_small.webp"
            alt="g.M Logo"
            fill
            sizes="(max-width: 768px) 64px, 200px"
            className="object-contain select-none brightness-0 invert object-left md:hidden"
            priority
            unoptimized
            draggable={false}
          />
          <Image
            src="/images/g.M_logo.webp"
            alt="g.M Logo"
            fill
            sizes="(max-width: 768px) 64px, 200px"
            className="hidden object-contain select-none brightness-0 invert object-left md:block"
            priority
            unoptimized
            draggable={false}
          />
        </Link>
      </div>

      <div className="pointer-events-none w-full pl-4 pr-4 relative z-[120]">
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
              className={`pointer-events-auto text-s hover:text-[#fe2e2e] hover:underline text-right text-white relative z-[130] ${
                pathname === '/archive' ? 'underline' : ''
              }`} 
            >
              Archive
            </Link>
          </div>

          <div className="flex flex-col lg:basis-1/6 px-2">
            <div className="flex-1" />
            <Link 
              href="/products" 
              className={`pointer-events-auto text-s hover:text-[#fe2e2e] hover:underline text-right text-white relative z-[130] ${
                pathname === '/products' ? 'underline' : ''
              }`} 
            >
              Shop
              <CartIndicator />
            </Link>
          </div>

          <div className="flex flex-col lg:basis-1/6 px-2">
            <div className="flex-1" />
            <Link 
              href="/info" 
              className={`pointer-events-auto text-s hover:text-[#fe2e2e] hover:underline text-right text-white relative z-[130] ${
                pathname === '/info' ? 'underline' : ''
              }`} 
            >
              Info
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}