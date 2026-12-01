import { Car, Clock, ExternalLink, MapPin } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export function LocationSection() {
  return (
    <section id="location" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-[0.06em] text-[#A85339] mb-2">
            Visit Us in Quezon City
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#2C1E16]"
            style={{ textWrap: 'balance' }}
          >
            Find a table on Maginhawa.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-7">
              {/* Address */}
              <div className="space-y-1.5 pb-6 border-b border-[#2C1E16]/10">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#A85339]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Address</span>
                </div>
                <p className="font-serif text-xl font-medium text-[#2C1E16]">
                  48 Maginhawa St., Teacher&apos;s Village East
                </p>
                <p className="text-sm text-[#2C1E16]/75">
                  Quezon City, Metro Manila 1101 · Two blocks from UP Diliman
                </p>
              </div>

              {/* Opening Hours */}
              <div id="hours" className="space-y-2.5 pb-6 border-b border-[#2C1E16]/10">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#A85339]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Opening Hours</span>
                </div>
                <dl className="space-y-2 text-sm">
                  {CAFE_INFO.hours.map((entry) => (
                    <div
                      key={entry.days}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-[#2C1E16]/80 font-medium">{entry.days}</dt>
                      <dd className="tabular-nums font-semibold text-[#2C1E16]">
                        {entry.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Parking Note */}
              <div className="space-y-1.5 pb-6 border-b border-[#2C1E16]/10">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#A85339]">
                  <Car className="h-4 w-4" aria-hidden="true" />
                  <span>Parking Note</span>
                </div>
                <p className="text-sm text-[#2C1E16]/75 leading-relaxed">
                  {CAFE_INFO.parkingNote}
                </p>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold tracking-wide text-[#2C1E16]/60">
                Follow Silong Coffee
              </p>
              <div className="flex flex-wrap items-center gap-4">
                {CAFE_INFO.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#2C1E16] hover:text-[#A85339] hover:underline underline-offset-4 transition-colors"
                  >
                    <span>{social.label}</span>
                    <span className="text-xs text-[#2C1E16]/55">({social.handle})</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Embedded Map Placeholder */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[340px] sm:min-h-[400px] overflow-hidden rounded-xl border border-[#2C1E16]/15 bg-[#EFE8DC] flex flex-col justify-between p-5 sm:p-7">
              {/* Architectural Neighborhood Street Grid Graphic */}
              <svg
                aria-hidden="true"
                viewBox="0 0 800 500"
                className="absolute inset-0 h-full w-full object-cover opacity-85"
                preserveAspectRatio="xMidYMid slice"
              >
                <rect width="800" height="500" fill="#EFE8DC" />
                {/* Soft city blocks */}
                <rect x="60" y="55" width="180" height="120" rx="8" fill="#E5DCCB" />
                <rect x="280" y="55" width="210" height="120" rx="8" fill="#E5DCCB" />
                <rect x="530" y="55" width="210" height="120" rx="8" fill="#E5DCCB" />
                <rect x="60" y="220" width="180" height="130" rx="8" fill="#E5DCCB" />
                <rect x="280" y="220" width="210" height="130" rx="8" fill="#DFD4C0" />
                <rect x="530" y="220" width="210" height="130" rx="8" fill="#E5DCCB" />
                <rect x="60" y="390" width="180" height="80" rx="8" fill="#E5DCCB" />
                <rect x="280" y="390" width="210" height="80" rx="8" fill="#E5DCCB" />
                <rect x="530" y="390" width="210" height="80" rx="8" fill="#E5DCCB" />

                {/* Neighborhood Roads */}
                <path d="M0 198 H800" stroke="#FAF7F2" strokeWidth="22" />
                <path d="M0 370 H800" stroke="#FAF7F2" strokeWidth="16" />
                <path d="M260 0 V500" stroke="#FAF7F2" strokeWidth="18" />
                <path d="M510 0 V500" stroke="#FAF7F2" strokeWidth="16" />

                {/* Street Labels */}
                <text
                  x="335"
                  y="202"
                  fill="#2C1E16"
                  fillOpacity="0.65"
                  fontSize="13"
                  fontWeight="600"
                  letterSpacing="1.5"
                >
                  MAGINHAWA ST.
                </text>
                <text
                  x="95"
                  y="374"
                  fill="#2C1E16"
                  fillOpacity="0.55"
                  fontSize="11"
                  fontWeight="500"
                  letterSpacing="1"
                >
                  MALINGAP ST.
                </text>
                <text
                  x="264"
                  y="120"
                  fill="#2C1E16"
                  fillOpacity="0.55"
                  fontSize="11"
                  fontWeight="500"
                  letterSpacing="1"
                  transform="rotate(-90 264 120)"
                >
                  MAGITING ST.
                </text>
                <text
                  x="514"
                  y="120"
                  fill="#2C1E16"
                  fillOpacity="0.55"
                  fontSize="11"
                  fontWeight="500"
                  letterSpacing="1"
                  transform="rotate(-90 514 120)"
                >
                  MASAYA ST.
                </text>
              </svg>

              {/* Top Neighborhood Marker */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="rounded-lg bg-[#FAF7F2]/95 border border-[#2C1E16]/10 px-3.5 py-2 shadow-sm">
                  <p className="text-xs font-semibold text-[#2C1E16]">
                    Teacher&apos;s Village East · Quezon City
                  </p>
                  <p className="text-[11px] text-[#2C1E16]/65">
                    3 mins from Quezon Memorial Circle &amp; UP Diliman
                  </p>
                </div>
              </div>

              {/* Center Pin Callout */}
              <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6">
                <div className="flex flex-col items-center">
                  <div className="rounded-lg bg-[#2C1E16] text-[#FAF7F2] px-3.5 py-2 shadow-md text-center mb-2">
                    <p className="font-serif text-sm font-medium">Silong Coffee</p>
                    <p className="text-[11px] text-[#E6B8A6]">48 Maginhawa St.</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B55E43] text-[#FAF7F2] shadow-md ring-4 ring-[#FAF7F2]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Bottom Open in Maps Action */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#FAF7F2]/95 border border-[#2C1E16]/10 px-4 py-3">
                <p className="text-xs text-[#2C1E16]/75">
                  Interactive neighborhood map · Tap for turn-by-turn route
                </p>
                <a
                  href={CAFE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#B55E43] px-4 py-2 text-xs font-medium text-[#FAF7F2] hover:bg-[#9A4A31] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
