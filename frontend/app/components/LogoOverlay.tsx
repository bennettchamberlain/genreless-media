'use client';

import Image from "next/image";
import Link from "next/link";

export default function LogoOverlay() {
  return (
    <div className="fixed top-5 left-4 z-[200] h-10 w-16 md:h-12 md:w-50">
      <Link href="/" className="relative block h-full w-full">
        <Image
          src="/images/genrelogo_small.webp"
          alt="G.M Logo"
          fill
          sizes="(max-width: 768px) 64px, 200px"
          className="object-contain select-none brightness-0 cursor-pointer md:hidden"
          priority
            unoptimized
          draggable={false}
        />
        <Image
          src="/images/g.M_logo.webp"
          alt="G.M Logo"
          fill
          sizes="(max-width: 768px) 64px, 200px"
          className="object-contain select-none brightness-0 cursor-pointer hidden md:block"
          priority
            unoptimized
          draggable={false}
        />
      </Link>
    </div>
  );
}
