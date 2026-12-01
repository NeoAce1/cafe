import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  CAFE_INFO,
  CartItem,
  DrinkTemperature,
  FoodPrepOption,
  getCartItemUnitPrice,
  MILK_SURCHARGE_PHP,
  MilkOption,
} from '../data/menuData';

interface PreOrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onUpdateTemperature: (cartItemId: string, temp: DrinkTemperature) => void;
  onUpdateMilk: (cartItemId: string, milk: MilkOption) => void;
  onUpdateFoodPrep: (cartItemId: string, prep: FoodPrepOption) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

const PICKUP_TIME_OPTIONS = [
  'ASAP (15–20 mins)',
  'In 30 minutes',
  'In 45 minutes',
  '9:00 AM',
  '10:30 AM',
  '12:00 PM',
  '2:00 PM',
  '4:00 PM',
  '6:00 PM',
];

export function PreOrderDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onUpdateTemperature,
  onUpdateMilk,
  onUpdateFoodPrep,
  onRemoveItem,
  onClearCart,
}: PreOrderDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [pickupTime, setPickupTime] = useState(PICKUP_TIME_OPTIONS[0]);
  const [orderNotes, setOrderNotes] = useState('');
  const [copiedState, setCopiedState] = useState<'idle' | 'copied' | 'error'>('idle');

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalPhp = items.reduce(
    (sum, item) => sum + getCartItemUnitPrice(item) * item.quantity,
    0
  );

  const formattedOrderMessage = (() => {
    if (items.length === 0) return '';

    const itemLines = items.map((item, idx) => {
      const unitPrice = getCartItemUnitPrice(item);
      const lineTotal = unitPrice * item.quantity;
      const optionParts: string[] = [];

      if (item.menuItem.isDrink) {
        optionParts.push(item.temperature);
        if (item.menuItem.supportsMilk) {
          optionParts.push(`${item.milk} Milk`);
        }
      } else {
        optionParts.push(item.foodPrep);
      }

      return `${idx + 1}. ${item.quantity}x ${item.menuItem.name} (${optionParts.join(', ')}) — ₱${lineTotal}`;
    });

    const lines = [
      `SILONG COFFEE PICKUP ORDER`,
      `Name: ${customerName.trim() || '(Please enter your name)'}`,
      `Pickup Time: ${pickupTime}`,
      ``,
      ...itemLines,
      ``,
      `Total: ₱${subtotalPhp}`,
    ];

    if (orderNotes.trim()) {
      lines.push(`Notes: ${orderNotes.trim()}`);
    }

    lines.push(`Branch: 48 Maginhawa St., Teacher's Village, QC`);
    return lines.join('\n');
  })();

  const handleCopyMessage = async () => {
    if (!formattedOrderMessage) return;
    try {
      await navigator.clipboard.writeText(formattedOrderMessage);
      setCopiedState('copied');
      window.setTimeout(() => setCopiedState('idle'), 2400);
    } catch {
      setCopiedState('error');
      window.setTimeout(() => setCopiedState('idle'), 2400);
    }
  };

  const handleMessengerClick = () => {
    if (formattedOrderMessage && navigator.clipboard) {
      navigator.clipboard.writeText(formattedOrderMessage).catch(() => {});
    }
  };

  const viberHref = `viber://forward?text=${encodeURIComponent(formattedOrderMessage)}`;

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preorder-drawer-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#1A110C]/55 backdrop-blur-[2px] transition-opacity duration-200"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF7F2] text-[#2C1E16] shadow-2xl border-l border-[#2C1E16]/15">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#2C1E16]/10 px-5 py-4 bg-[#FAF7F2]">
          <div>
            <h2 id="preorder-drawer-title" className="font-serif text-xl font-medium text-[#2C1E16]">
              Your Pre-Order
            </h2>
            <p className="text-xs text-[#2C1E16]/65 tabular-nums">
              {totalItems === 0
                ? 'Select items from the menu to start'
                : `${totalItems} ${totalItems === 1 ? 'item' : 'items'} · Pickup at Maginhawa`}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close pre-order cart"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#2C1E16]/75 hover:bg-[#F2ECE2] hover:text-[#2C1E16] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-14 px-4">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F2ECE2] text-[#A85339]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-medium text-[#2C1E16] mb-2">
                Your pickup bag is empty
              </h3>
              <p className="text-sm text-[#2C1E16]/70 max-w-xs mb-6 leading-relaxed">
                Browse our signature Philippine espresso, ceremonial Uji matcha, and fresh
                pastries to build your pre-order.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#B55E43] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] hover:bg-[#9A4A31] transition-colors"
              >
                Browse Menu
              </a>
            </div>
          ) : (
            <>
              {/* Itemized Customizations */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wide text-[#2C1E16]/60">
                    Order Items
                  </span>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs font-medium text-[#A85339] hover:underline cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>

                {items.map((item) => {
                  const unitPrice = getCartItemUnitPrice(item);
                  const lineTotal = unitPrice * item.quantity;

                  return (
                    <div
                      key={item.cartItemId}
                      className="rounded-xl bg-[#FFFFFF] border border-[#2C1E16]/10 p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-serif text-base font-medium text-[#2C1E16]">
                            {item.menuItem.name}
                          </h3>
                          <p className="text-xs text-[#2C1E16]/60 tabular-nums">
                            ₱{unitPrice} each
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="tabular-nums text-sm font-semibold text-[#2C1E16]">
                            ₱{lineTotal}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartItemId)}
                            aria-label={`Remove ${item.menuItem.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#2C1E16]/50 hover:bg-[#F2ECE2] hover:text-[#A85339] transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {/* Drink Options: Iced / Hot + Milk */}
                      {item.menuItem.isDrink ? (
                        <div className="space-y-2.5 pt-1">
                          <div>
                            <span className="block text-[11px] font-medium text-[#2C1E16]/65 mb-1">
                              Preparation
                            </span>
                            <div className="grid grid-cols-2 gap-1.5 bg-[#F2ECE2] p-1 rounded-lg">
                              {(['Iced', 'Hot'] as DrinkTemperature[]).map((temp) => (
                                <button
                                  key={temp}
                                  type="button"
                                  onClick={() => onUpdateTemperature(item.cartItemId, temp)}
                                  className={`min-h-[36px] rounded-md text-xs font-medium transition-colors cursor-pointer ${
                                    item.temperature === temp
                                      ? 'bg-[#2C1E16] text-[#FAF7F2]'
                                      : 'text-[#2C1E16]/75 hover:text-[#2C1E16]'
                                  }`}
                                >
                                  {temp}
                                </button>
                              ))}
                            </div>
                          </div>

                          {item.menuItem.supportsMilk && (
                            <div>
                              <span className="block text-[11px] font-medium text-[#2C1E16]/65 mb-1">
                                Milk Choice
                              </span>
                              <div className="grid grid-cols-3 gap-1.5 bg-[#F2ECE2] p-1 rounded-lg">
                                {(['Regular', 'Oat', 'Soy'] as MilkOption[]).map((milk) => {
                                  const extra = MILK_SURCHARGE_PHP[milk];
                                  return (
                                    <button
                                      key={milk}
                                      type="button"
                                      onClick={() => onUpdateMilk(item.cartItemId, milk)}
                                      className={`min-h-[36px] rounded-md px-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                        item.milk === milk
                                          ? 'bg-[#2C1E16] text-[#FAF7F2]'
                                          : 'text-[#2C1E16]/75 hover:text-[#2C1E16]'
                                      }`}
                                    >
                                      {milk}
                                      {extra > 0 ? ` +₱${extra}` : ''}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="pt-1">
                          <span className="block text-[11px] font-medium text-[#2C1E16]/65 mb-1">
                            Serving Preference
                          </span>
                          <div className="grid grid-cols-2 gap-1.5 bg-[#F2ECE2] p-1 rounded-lg">
                            {(['As-Is', 'Warmed'] as FoodPrepOption[]).map((prep) => (
                              <button
                                key={prep}
                                type="button"
                                onClick={() => onUpdateFoodPrep(item.cartItemId, prep)}
                                className={`min-h-[36px] rounded-md text-xs font-medium transition-colors cursor-pointer ${
                                  item.foodPrep === prep
                                    ? 'bg-[#2C1E16] text-[#FAF7F2]'
                                    : 'text-[#2C1E16]/75 hover:text-[#2C1E16]'
                                }`}
                              >
                                {prep}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Quantity Stepper */}
                      <div className="flex items-center justify-between pt-2 border-t border-[#2C1E16]/10">
                        <span className="text-xs text-[#2C1E16]/65">Quantity</span>
                        <div className="inline-flex items-center gap-1 rounded-lg border border-[#2C1E16]/15 bg-[#FAF7F2] p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                            aria-label={`Decrease quantity of ${item.menuItem.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#2C1E16] hover:bg-[#EAE1D3] transition-colors cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center text-sm font-semibold tabular-nums text-[#2C1E16]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                            aria-label={`Increase quantity of ${item.menuItem.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#2C1E16] hover:bg-[#EAE1D3] transition-colors cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Customer Details */}
              <div className="space-y-4 pt-2 border-t border-[#2C1E16]/10">
                <h3 className="font-serif text-base font-medium text-[#2C1E16]">
                  Pickup Details
                </h3>

                <div>
                  <label
                    htmlFor="preorder-name"
                    className="block text-xs font-medium text-[#2C1E16]/80 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="preorder-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Marco Reyes"
                    className="w-full min-h-[44px] rounded-lg border border-[#2C1E16]/20 bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#2C1E16] placeholder:text-[#2C1E16]/40 focus:border-[#B55E43] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="preorder-time"
                    className="block text-xs font-medium text-[#2C1E16]/80 mb-1.5"
                  >
                    Preferred Pickup Time
                  </label>
                  <select
                    id="preorder-time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full min-h-[44px] rounded-lg border border-[#2C1E16]/20 bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#2C1E16] focus:border-[#B55E43] focus:outline-none"
                  >
                    {PICKUP_TIME_OPTIONS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="preorder-notes"
                    className="block text-xs font-medium text-[#2C1E16]/80 mb-1.5"
                  >
                    Special Requests (Optional)
                  </label>
                  <input
                    id="preorder-notes"
                    type="text"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="e.g. Less ice, extra napkins"
                    className="w-full min-h-[44px] rounded-lg border border-[#2C1E16]/20 bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#2C1E16] placeholder:text-[#2C1E16]/40 focus:border-[#B55E43] focus:outline-none"
                  />
                </div>
              </div>

              {/* Formatted Order Message Preview */}
              <div className="space-y-2 pt-2 border-t border-[#2C1E16]/10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#2C1E16]/75">
                    Formatted Order Summary
                  </span>
                  <span className="text-xs text-[#2C1E16]/55">Ready to paste</span>
                </div>
                <pre className="whitespace-pre-wrap rounded-xl bg-[#F2ECE2] border border-[#2C1E16]/10 p-3.5 text-xs leading-relaxed text-[#2C1E16] font-sans">
                  {formattedOrderMessage}
                </pre>
              </div>
            </>
          )}
        </div>

        {/* Sticky Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#2C1E16]/15 bg-[#FFFFFF] px-5 py-4 space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-[#2C1E16]/75">Estimated Total</span>
              <span className="font-serif text-2xl font-semibold tabular-nums text-[#2C1E16]">
                ₱{subtotalPhp}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="w-full inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2C1E16] px-4 py-2.5 text-sm font-medium text-[#FAF7F2] hover:bg-[#3F2C21] transition-colors cursor-pointer"
            >
              {copiedState === 'copied' ? (
                <>
                  <Check className="h-4 w-4 text-[#E6B8A6]" aria-hidden="true" />
                  <span>Order Message Copied</span>
                </>
              ) : copiedState === 'error' ? (
                <span>Copy failed — select text above</span>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#E6B8A6]" aria-hidden="true" />
                  <span>Copy Order Message</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={CAFE_INFO.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleMessengerClick}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#B55E43] px-3 py-2 text-xs sm:text-sm font-medium text-[#FAF7F2] hover:bg-[#9A4A31] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Messenger</span>
              </a>

              <a
                href={viberHref}
                onClick={handleMessengerClick}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#2C1E16]/20 bg-[#FAF7F2] px-3 py-2 text-xs sm:text-sm font-medium text-[#2C1E16] hover:bg-[#F2ECE2] transition-colors whitespace-nowrap"
              >
                <Send className="h-4 w-4 shrink-0 text-[#A85339]" aria-hidden="true" />
                <span>Send via Viber</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
