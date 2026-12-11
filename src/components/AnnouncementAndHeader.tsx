import { useState } from 'react';
import { Menu, MessageCircle, ArrowUpRight, Truck, Wallet, Clock, X } from 'lucide-react';
import { ORDER_NOW_URL, WHATSAPP_URL } from '../data/balmData';

const NAV_LINKS = [
  { label: 'Product', href: '#product-intro' },
  { label: 'Benefits', href: '#uses' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'How to Use', href: '#how-to-use' },
  { label: 'FAQs', href: '#faqs' },
];

export function AnnouncementAndHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Section 01 — Minimal Announcement Bar */}
      <div className="bg-[#172D28] text-[#F5F2E9] border-b border-[#F5F2E9]/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-center text-[11px] sm:text-xs font-medium tracking-[0.04em]">
          <div className="flex items-center justify-center gap-3 sm:gap-5 overflow-x-auto no-scrollbar whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#BDA16F]" strokeWidth={1.6} aria-hidden="true" />
              <span>Free Delivery Across Pakistan</span>
            </span>
            <span className="h-3 w-px bg-[#F5F2E9]/25 shrink-0" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <Wallet className="w-3.5 h-3.5 text-[#BDA16F]" strokeWidth={1.6} aria-hidden="true" />
              <span>Cash on Delivery</span>
            </span>
            <span className="hidden sm:inline-block h-3 w-px bg-[#F5F2E9]/25 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#BDA16F]" strokeWidth={1.6} aria-hidden="true" />
              <span>Estimated 3–4 Working Days</span>
            </span>
          </div>
        </div>
      </div>

      {/* Section 02 — Ivory Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#F5F2E9]/95 backdrop-blur-md border-b border-[#D8DDD4]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-14 sm:h-[68px] flex items-center justify-between gap-6 lg:gap-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-[#172D28] whitespace-nowrap shrink-0 group"
            aria-label="Japanese Balm Home"
          >
            <span
              className="w-5 h-5 rounded-[4px] border border-[#B92D39] flex items-center justify-center text-[10px] font-semibold tracking-tighter text-[#B92D39] transition-colors group-hover:bg-[#B92D39] group-hover:text-white"
              aria-hidden="true"
            >
              JB
            </span>
            <span className="font-serif text-lg sm:text-[21px] font-semibold tracking-[-0.015em]">
              Japanese Balm
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-[13px] font-semibold tracking-[0.02em] text-[#242824]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link-underline whitespace-nowrap shrink-0 py-1 text-[#242824] hover:text-[#172D28] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] border border-[#D8DDD4] bg-white/80 text-[#172D28] hover:border-[#25D366] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" strokeWidth={2} />
            </a>

            <a
              href={ORDER_NOW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[8px] bg-[#172D28] text-[#F5F2E9] hover:bg-[#10231E] transition-colors text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0"
            >
              <span>Order Now</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#BDA16F]" strokeWidth={2} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[8px] border border-[#D8DDD4] bg-white/80 text-[#172D28] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#D8DDD4] bg-[#F5F2E9] px-4 py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#D8DDD4]/70">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-sm font-semibold text-[#172D28] flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#667068]" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
              <a
                href={ORDER_NOW_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm font-semibold text-[#B92D39] flex items-center justify-between"
              >
                <span>Order Now on japanesebalm.store</span>
                <span className="text-xs" aria-hidden="true">
                  ↗
                </span>
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
