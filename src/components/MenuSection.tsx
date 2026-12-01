import { useState } from 'react';
import { Check, Coffee, Plus } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  MenuItem,
} from '../data/menuData';

interface MenuSectionProps {
  onAddToOrder: (item: MenuItem) => void;
}

export function MenuSection({ onAddToOrder }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('signature-coffee');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const currentCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeCategory) ?? MENU_CATEGORIES[0];

  const visibleItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleAdd = (item: MenuItem) => {
    onAddToOrder(item);
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
    }, 1100);
  };

  return (
    <section id="menu" className="py-16 sm:py-24 border-b border-[#2C1E16]/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs font-semibold tracking-[0.06em] text-[#A85339] mb-2">
            Daily Bar &amp; Bakehouse
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#2C1E16] mb-3"
            style={{ textWrap: 'balance' }}
          >
            Crafted to order, ready for pickup.
          </h2>
          <p className="text-sm sm:text-base text-[#2C1E16]/75 leading-relaxed">
            Add items below to customize Iced or Hot preparation and milk choices in your pre-order
            bag. All prices in Philippine Peso (₱).
          </p>
        </div>

        {/* Filterable Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-8 sm:mb-10 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#2C1E16] text-[#FAF7F2]'
                    : 'bg-[#F2ECE2] text-[#2C1E16]/80 hover:bg-[#EAE1D3] hover:text-[#2C1E16]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Spotlight + Uniform Menu Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Category Visual Spotlight */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-xl bg-[#F2ECE2] overflow-hidden border border-[#2C1E16]/10">
            <div className="aspect-[4/3] w-full bg-[#EAE1D3] overflow-hidden">
              {!failedImages[currentCategory.id] ? (
                <img
                  src={currentCategory.image}
                  alt={currentCategory.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [currentCategory.id]: true }))
                  }
                  className="h-full w-full object-cover transition-transform duration-300"
                />
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center bg-[#EAE1D3] text-[#2C1E16]/50 p-6 text-center">
                  <Coffee className="h-10 w-10 mb-2" aria-hidden="true" />
                  <span className="font-serif text-base font-medium text-[#2C1E16]">
                    {currentCategory.label}
                  </span>
                </div>
              )}
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-xs font-medium text-[#A85339] mb-1.5">
                {currentCategory.provenance}
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#2C1E16] mb-2">
                {currentCategory.spotlightTitle}
              </h3>
              <p className="text-sm text-[#2C1E16]/75 leading-relaxed">
                {currentCategory.description}
              </p>
            </div>
          </aside>

          {/* Uniform 2-Column Item Grid */}
          <div
            role="tabpanel"
            aria-label={currentCategory.label}
            className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {visibleItems.map((item) => {
              const isRecentlyAdded = recentlyAddedId === item.id;
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl bg-[#FFFFFF] border border-[#2C1E16]/10 p-5 sm:p-6 transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    {/* Quiet unboxed kicker row — identical height across all cards */}
                    <div className="flex items-center gap-2 text-xs mb-2">
                      {item.bestSeller ? (
                        <>
                          <span className="font-semibold text-[#A85339]">Best Seller</span>
                          <span aria-hidden="true" className="text-[#2C1E16]/30">
                            ·
                          </span>
                          <span className="text-[#2C1E16]/60">{item.houseTag}</span>
                        </>
                      ) : (
                        <span className="text-[#2C1E16]/60">{item.houseTag}</span>
                      )}
                    </div>

                    {/* Title & Price Row */}
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h4 className="font-serif text-lg sm:text-xl font-medium text-[#2C1E16] leading-snug">
                        {item.name}
                      </h4>
                      <span className="tabular-nums text-base font-semibold text-[#2C1E16] shrink-0">
                        ₱{item.pricePhp}
                      </span>
                    </div>

                    {/* Short Description */}
                    <p className="text-sm text-[#2C1E16]/75 leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="pt-4 border-t border-[#2C1E16]/10 flex items-center justify-between gap-3">
                    <span className="text-xs text-[#2C1E16]/55">
                      {item.isDrink
                        ? item.supportsMilk
                          ? 'Iced / Hot · Oat or Soy'
                          : 'Iced / Hot'
                        : 'Freshly prepared'}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isRecentlyAdded
                          ? 'bg-[#2C1E16] text-[#FAF7F2]'
                          : 'bg-[#B55E43] text-[#FAF7F2] hover:bg-[#9A4A31]'
                      }`}
                    >
                      {isRecentlyAdded ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>Add to Pre-Order</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
