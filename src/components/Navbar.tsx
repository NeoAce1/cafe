import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  totalItems: number;
  onOpenCart: () => void;
}

export function Navbar({ totalItems, onOpenCart }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#2C1E16]/10">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#2C1E16] whitespace-nowrap shrink-0"
        >
          Silong Coffee
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2C1E16]/75"
        >
          <a
            href="#menu"
            className="hover:text-[#2C1E16] hover:underline underline-offset-4 decoration-[#B55E43] transition-colors whitespace-nowrap shrink-0"
          >
            Menu
          </a>
          <a
            href="#story"
            className="hover:text-[#2C1E16] hover:underline underline-offset-4 decoration-[#B55E43] transition-colors whitespace-nowrap shrink-0"
          >
            Our Story
          </a>
          <a
            href="#location"
            className="hover:text-[#2C1E16] hover:underline underline-offset-4 decoration-[#B55E43] transition-colors whitespace-nowrap shrink-0"
          >
            Location
          </a>
          <a
            href="#hours"
            className="hover:text-[#2C1E16] hover:underline underline-offset-4 decoration-[#B55E43] transition-colors whitespace-nowrap shrink-0"
          >
            Hours
          </a>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open pre-order cart with ${totalItems} items`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2C1E16] px-4 py-2 text-sm font-medium text-[#FAF7F2] transition-colors duration-150 hover:bg-[#3F2C21] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#E6B8A6]" aria-hidden="true" />
            <span>Pre-Order</span>
            {totalItems > 0 && (
              <span className="tabular-nums font-semibold text-[#E6B8A6]">
                ({totalItems})
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
