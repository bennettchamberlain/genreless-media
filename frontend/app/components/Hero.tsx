"use client";

import LogoOverlay from "./LogoOverlay";
import HeroVideo from "./HeroVideo";

export default function Hero() {
  return (
    <div className="w-full min-h-[80vh] md:min-h-[75vh] relative bg-[#dadad6] pt-16">
      {/* Video container - responsive positioning with max width constraint */}
      <div className="w-full h-full min-h-[calc(80vh-4rem)] md:min-h-[calc(75vh-4rem)] px-0 md:px-8 pt-12 pb-12 md:pb-38 max-w-7xl mx-auto">
        {/* Mobile layout - stacked */}
        <div className="md:hidden flex flex-col items-center space-y-8">
          <HeroVideo className="w-full" />

          {/* Text below video on mobile */}
          <div className="w-full max-w-full px-4">
            <div className="text-[#000000] text-xl max-w-lg leading-relaxed space-y-4 font-['Helvetica'] text-left" style={{ transform: 'scaleY(1.2)', transformOrigin: 'left top' }}>
              <p className="mb-4">
                Our specialties include creative direction, holistic release rollouts, photography, and commercial productions.
              </p>
              <p className="mb-6">
                With every project we bring a hands-on, intentional approach to each stage of the process.
              </p>
            </div>
          </div>
        </div>

        {/* Desktop layout - overlapping */}
        <div className="hidden md:block relative w-full h-full flex items-center">
          <HeroVideo className="w-full max-w-4xl ml-auto" />

          {/* Responsive overlapping blue text - moved up more */}
          <div className="absolute top-1/5 left-8 md:left-16 lg:left-24 xl:left-21 z-10 max-w-sm md:max-w-md lg:max-w-lg" style={{ mixBlendMode: 'difference' }}>
            <div className="text-white text-lg md:text-xl lg:text-2xl leading-relaxed space-y-4 md:space-y-6 font-['Helvetica']" style={{ transform: 'scaleY(1.2)', transformOrigin: 'left top',}}>
              <p className="mb-4 md:mb-6">
                Our specialties include creative direction, holistic release rollouts, photography, and commercial productions.
              </p>
              <p>
                With every project we bring a hands-on, intentional approach to each stage of the process.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Logo overlay */}
      <LogoOverlay />
    </div>
  );
}
