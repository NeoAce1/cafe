import { useState } from 'react';
import { ArrowDown, MapPin, Coffee } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-[#2C1E16] min-h-[76vh] sm:min-h-[82vh] flex items-end"
    >
      {/* Background Photography with Fallback */}
      {!imgFailed ? (
        <img
          src={CAFE_INFO.heroImage}
          alt="Barista pouring steamed milk into a ceramic cup at Silong Coffee in Quezon City"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#3D291D] via-[#2C1E16] to-[#1A110C] flex items-center justify-center"
        >
          <Coffee className="h-24 w-24 text-[#FAF7F2]/10" />
        </div>
      )}

      {/* Measured contrast scrim ensuring >= 4.5:1 legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1A110C]/92 via-[#1A110C]/55 to-[#1A110C]/25"
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-24 pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#E6B8A6] mb-3">
            Teacher&apos;s Village · Quezon City
          </p>

          <h1
            className="font-serif text-[clamp(2.35rem,5.2vw,4.25rem)] font-medium leading-[1.08] tracking-tight text-[#FAF7F2] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Slow mornings, roasted with intention.
          </h1>

          <p className="text-base sm:text-lg text-[#FAF7F2]/85 leading-relaxed max-w-xl mb-8">
            Single-origin Philippine espresso, ceremonial Uji matcha, and 48-hour butter croissants
            served in a quiet sunlit corner along Maginhawa.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#menu"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#B55E43] px-6 py-3 text-sm sm:text-base font-medium text-[#FAF7F2] transition-colors duration-150 hover:bg-[#9A4A31] whitespace-nowrap shrink-0"
            >
              <span>View Menu</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#location"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#FAF7F2]/35 bg-[#2C1E16]/55 backdrop-blur-sm px-6 py-3 text-sm sm:text-base font-medium text-[#FAF7F2] transition-colors duration-150 hover:bg-[#FAF7F2]/15 whitespace-nowrap shrink-0"
            >
              <MapPin className="h-4 w-4 text-[#E6B8A6]" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
