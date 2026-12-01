import { CAFE_INFO } from '../data/menuData';

export function Footer() {
  return (
    <footer className="bg-[#2C1E16] text-[#FAF7F2] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[#FAF7F2]/15">
          <div>
            <p className="font-serif text-2xl font-medium text-[#FAF7F2] mb-1">
              {CAFE_INFO.name}
            </p>
            <p className="text-sm text-[#FAF7F2]/70">{CAFE_INFO.address}</p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm text-[#FAF7F2]/80"
          >
            <a href="#menu" className="hover:text-[#E6B8A6] transition-colors">
              Menu
            </a>
            <a href="#story" className="hover:text-[#E6B8A6] transition-colors">
              Our Story
            </a>
            <a href="#location" className="hover:text-[#E6B8A6] transition-colors">
              Location
            </a>
            <a href="#hours" className="hover:text-[#E6B8A6] transition-colors">
              Hours
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#FAF7F2]/60">
          <p>© {new Date().getFullYear()} Silong Coffee. Roasted &amp; brewed in Quezon City.</p>
          <p>Daily 7:30 AM onwards · Maginhawa, Teacher&apos;s Village</p>
        </div>
      </div>
    </footer>
  );
}
