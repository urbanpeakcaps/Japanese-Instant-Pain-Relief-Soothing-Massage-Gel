import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  HERO_GALLERY,
  ORDER_NOW_URL,
  PRODUCT_DETAILS,
  UNIT_PRICE,
  buildWhatsAppOrderUrl,
  formatPKR,
} from '../data/balmData';
import { SafeImage } from './SafeImage';

export function EditorialHero() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const activePhoto = HERO_GALLERY[activePhotoIndex] ?? HERO_GALLERY[0];
  const totalPrice = UNIT_PRICE * quantity;

  const whatsappDirectMessage = `Assalam-o-Alaikum, I would like to order Japanese Instant Pain Relief Soothing Massage Gel (50g):\n• Quantity: ${quantity} jar(s)\n• Total: ${formatPKR(totalPrice)} (Free Cash on Delivery across Pakistan)\n\nPlease share delivery confirmation steps.`;

  return (
    <section
      id="top"
      className="relative bg-[#F5F2E9] bg-grain border-b border-[#D8DDD4] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-24"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,3fr)] gap-8 xl:gap-11 items-start">
          {/* Left Column (30%) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:pt-3"
          >
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#667068] mb-4">
                Japanese Botanical Apothecary · 50g
              </p>

              <h1 className="font-serif text-[34px] sm:text-[42px] lg:text-[48px] xl:text-[54px] leading-[1.06] tracking-[-0.02em] text-[#172D28] mb-6">
                Japanese Instant
                <br />
                <span className="italic font-normal text-[#10231E]">Pain Relief</span> Soothing
                <br />
                Massage Gel in Pakistan
              </h1>

              <p className="text-[15px] sm:text-base leading-[1.68] text-[#242824]/85 max-w-md mb-6">
                <a
                  href={ORDER_NOW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#172D28] underline decoration-[#BDA16F] underline-offset-4 hover:text-[#B92D39] transition-colors"
                >
                  Japanese Instant Pain Relief Soothing Massage Gel
                </a>{' '}
                is a fast-absorbing botanical formula crafted with crystalline menthol, camphor, and
                eucalyptus oil to bring cool, calming comfort to stiff necks, shoulders, back,
                knees, and tired muscles.
              </p>
            </div>

            <div className="pt-5 border-t border-[#D8DDD4] space-y-4">
              <div className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#242824]/85">
                <Truck
                  className="w-4 h-4 text-[#172D28] shrink-0 mt-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>
                  Free Cash on Delivery across Pakistan in{' '}
                  <strong className="font-semibold text-[#172D28]">3–4 working days</strong>.
                </span>
              </div>

              <a
                href="#product-intro"
                className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#172D28] hover:text-[#B92D39] transition-colors group"
              >
                <span>Explore Product</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </a>
            </div>
          </motion.div>

          {/* Center Column (40%) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative w-full bg-[#ECE7DA] border border-[#D8DDD4] rounded-[10px] p-3 sm:p-4 overflow-hidden">
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2 absolute top-6 right-5 z-10 writing-vertical text-[10px] font-semibold uppercase tracking-[0.22em] text-[#172D28]/70 select-none bg-[#F5F2E9]/85 px-1 py-2 rounded-[4px]"
              >
                <span>Soothing Massage Gel</span>
                <span className="w-px h-6 bg-[#BDA16F]" />
                <span>50g Sealed Jar</span>
              </div>

              <div className="relative aspect-[4/3.6] sm:aspect-[4/3.8] w-full overflow-hidden rounded-[6px] bg-[#E2E9DF]/40">
                <SafeImage
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  styleVariant={activePhoto.styleVariant}
                  loading="eager"
                  className="w-full h-full object-cover transition-all duration-500"
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-[#667068] px-1">
                <span>{activePhoto.label}</span>
                <span className="tabular-nums text-[#172D28] font-semibold">
                  0{activePhotoIndex + 1} / 0{HERO_GALLERY.length}
                </span>
              </div>
            </div>

            <div
              className="mt-3.5 grid grid-cols-4 gap-2.5 w-full"
              role="group"
              aria-label="Product photograph gallery"
            >
              {HERO_GALLERY.map((thumb, idx) => {
                const isSelected = idx === activePhotoIndex;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={`View ${thumb.label}`}
                    aria-pressed={isSelected}
                    className={`group relative overflow-hidden rounded-[6px] border transition-all cursor-pointer aspect-[4/3] bg-[#F5F2E9] ${
                      isSelected
                        ? 'border-[#172D28] ring-1 ring-[#172D28]'
                        : 'border-[#D8DDD4] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={thumb.src}
                      alt={thumb.alt}
                      styleVariant={thumb.styleVariant}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column (30%): Normal Standard Product Purchase Panel */}
          <motion.aside
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Order Japanese Balm"
            className="bg-white border border-[#D8DDD4] rounded-[10px] p-5 sm:p-6 lg:sticky lg:top-24"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D8DDD4]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#667068]">
                  {PRODUCT_DETAILS.weightLabel}
                </p>
                <h2 className="font-serif text-[24px] leading-tight text-[#172D28] mt-1">
                  Japanese Balm
                </h2>
                <p className="text-xs text-[#667068] mt-0.5">Soothing Massage Gel</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-serif text-[28px] leading-none text-[#172D28] tabular-nums">
                  {formatPKR(totalPrice)}
                </p>
                <p className="text-[11px] font-medium text-[#667068] mt-1">Free Delivery</p>
              </div>
            </div>

            <ul className="mt-4 space-y-2.5 text-[13px] text-[#242824]/85">
              {PRODUCT_DETAILS.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-[#172D28] shrink-0 mt-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 pt-4 border-t border-[#D8DDD4] flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#667068] block">
                  Quantity
                </span>
                <span className="text-xs text-[#172D28] tabular-nums">
                  {formatPKR(UNIT_PRICE)} per 50g jar
                </span>
              </div>
              <div className="inline-flex items-center border border-[#D8DDD4] rounded-[8px] bg-[#F5F2E9]/50">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-9 flex items-center justify-center text-[#172D28] hover:bg-[#E2E9DF] rounded-l-[7px] transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span
                  className="w-10 text-center text-sm font-semibold text-[#172D28] tabular-nums"
                  aria-live="polite"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-9 flex items-center justify-center text-[#172D28] hover:bg-[#E2E9DF] rounded-r-[7px] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <a
                href={ORDER_NOW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 px-5 rounded-[8px] bg-[#172D28] hover:bg-[#10231E] text-[#F5F2E9] font-semibold text-sm tracking-[0.02em] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Order Now — {formatPKR(totalPrice)}</span>
                <ArrowUpRight className="w-4 h-4 text-[#BDA16F]" strokeWidth={2} aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppOrderUrl(whatsappDirectMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 px-5 rounded-[8px] border border-[#172D28]/25 bg-white hover:border-[#25D366] hover:bg-[#E2E9DF]/30 text-[#172D28] font-semibold text-[13px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" strokeWidth={2} />
                <span>Order Instantly via WhatsApp</span>
              </a>
            </div>

            <div className="mt-4 pt-4 border-t border-[#D8DDD4] space-y-1.5 text-xs text-[#667068]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#172D28] shrink-0" />
                <span>Sealed 50g jar · Pay Cash on Delivery</span>
              </div>
              <p className="pl-5.5 text-[11px]">
                Zero courier charges anywhere in Pakistan · 3–4 working days
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
