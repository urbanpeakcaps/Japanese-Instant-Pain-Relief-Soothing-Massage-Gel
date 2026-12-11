import { useState } from 'react';
import { ArrowUpRight, MessageCircle, Minus, Plus, X } from 'lucide-react';
import {
  FAQ_ITEMS,
  ORDER_NOW_URL,
  SITE_URL,
  SOCIAL_LINKS,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
  WHATSAPP_URL,
} from '../data/balmData';

type PolicyType = 'privacy' | 'delivery' | 'returns' | null;

const POLICY_CONTENT: Record<Exclude<PolicyType, null>, { title: string; body: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'Japanese Balm (japanesebalm.store) collects only the contact and delivery details you provide—such as your name, mobile number, city, and shipping address—strictly to fulfill your Cash on Delivery order and coordinate courier dispatch.',
      'We do not sell, rent, or trade customer phone numbers or addresses to third-party marketing lists. For data deletion or order inquiries, email support@japanesebalm.store.',
    ],
  },
  delivery: {
    title: 'Nationwide Cash on Delivery Terms',
    body: [
      'Standard delivery across Pakistan is completely free of charge. Most orders arrive within 3 to 4 working days via registered courier partners.',
      'Please verify that the outer carton and 50g jar seal are intact upon delivery before completing Cash on Delivery payment to the rider.',
    ],
  },
  returns: {
    title: '7-Day Customer Support & Return Policy',
    body: [
      'Sealed, unopened, and unused 50g Japanese Balm jars may be reported for return or replacement within 7 days of delivery if damaged in transit or incorrect.',
      'To initiate a support review, share your order reference and parcel photo via WhatsApp at 0333 7237236 or email support@japanesebalm.store.',
    ],
  },
};

export function FaqSocialFooter() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);

  return (
    <>
      {/* Section 18 — Minimalist FAQ Section */}
      <section
        id="faqs"
        className="bg-[#F5F2E9] py-12 sm:py-16 lg:py-28 border-b border-[#D8DDD4]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667068] mb-3">
                English &amp; Roman Urdu Guide
              </p>
              <h2 className="font-serif text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.08] text-[#172D28]">
                Frequently <span className="italic font-normal">Asked</span> Questions
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#242824]/85">
                Clear answers regarding ingredients, daily topical application, Cash on Delivery,
                and delivery timelines across Pakistan.
              </p>

              <div className="mt-7 pt-5 border-t border-[#D8DDD4] space-y-2 text-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#667068]">
                  Need Personal Help?
                </p>
                <div className="flex flex-col gap-1.5">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-[#172D28] hover:text-[#B92D39] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>Message Support on WhatsApp ({SUPPORT_PHONE})</span>
                  </a>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="text-xs text-[#667068] hover:text-[#172D28] transition-colors"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 border-t border-b border-[#D8DDD4] divide-y divide-[#D8DDD4]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqId === item.id;
                const numberLabel = String(idx + 1).padStart(2, '0');

                return (
                  <div
                    key={item.id}
                    className={`transition-colors duration-200 ${
                      isOpen ? 'bg-[#E2E9DF]/55' : 'bg-transparent'
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        id={`faq-btn-${item.id}`}
                        onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                        className="w-full py-5 px-4 sm:px-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                      >
                        <div className="flex items-start gap-4 sm:gap-5">
                          <span className="text-xs font-semibold text-[#667068] tabular-nums pt-1 shrink-0">
                            {numberLabel}
                          </span>
                          <div>
                            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#667068] mb-1">
                              {item.language}
                            </span>
                            <span className="font-serif text-[19px] sm:text-[22px] leading-snug text-[#172D28] block">
                              {item.question}
                            </span>
                          </div>
                        </div>

                        <span className="w-8 h-8 rounded-[6px] border border-[#D8DDD4] bg-[#F5F2E9] flex items-center justify-center text-[#172D28] shrink-0 mt-1">
                          {isOpen ? (
                            <Minus className="w-3.5 h-3.5" strokeWidth={1.8} />
                          ) : (
                            <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
                          )}
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${item.id}`}
                      hidden={!isOpen}
                      className="px-4 sm:px-6 pb-6 pl-12 sm:pl-16 text-[15px] leading-relaxed text-[#242824]/90"
                    >
                      {item.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 19 — Social Media Bar */}
      <section className="bg-white py-10 sm:py-14 border-b border-[#D8DDD4]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667068] mb-1.5 text-center md:text-left">
              Community &amp; Sharing
            </p>
            <h2 className="font-serif text-[26px] sm:text-[32px] text-[#172D28] text-center md:text-left">
              Stay Connected With Japanese Balm
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Japanese Balm on Facebook"
              className="group h-11 px-4 rounded-[8px] border border-[#D8DDD4] bg-[#FAF8F2] hover:border-[#172D28] hover:bg-[#172D28] text-[#172D28] hover:text-[#F5F2E9] inline-flex items-center gap-2 text-xs font-semibold transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.4v8h3.1z" />
              </svg>
              <span>Facebook</span>
            </a>

            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Japanese Balm on Instagram"
              className="group h-11 px-4 rounded-[8px] border border-[#D8DDD4] bg-[#FAF8F2] hover:border-[#172D28] hover:bg-[#172D28] text-[#172D28] hover:text-[#F5F2E9] inline-flex items-center gap-2 text-xs font-semibold transition-all"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 stroke-current fill-none"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
              </svg>
              <span>Instagram</span>
            </a>

            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Japanese Balm on YouTube"
              className="group h-11 px-4 rounded-[8px] border border-[#D8DDD4] bg-[#FAF8F2] hover:border-[#172D28] hover:bg-[#172D28] text-[#172D28] hover:text-[#F5F2E9] inline-flex items-center gap-2 text-xs font-semibold transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29.4 29.4 0 0 0 1.9 12a29.4 29.4 0 0 0 .5 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29.4 29.4 0 0 0 22.1 12a29.4 29.4 0 0 0-.5-4.8zM10 15.1V8.9l5.3 3.1-5.3 3.1z" />
              </svg>
              <span>YouTube</span>
            </a>

            <a
              href={SOCIAL_LINKS.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Japanese Balm on X"
              className="group h-11 px-4 rounded-[8px] border border-[#D8DDD4] bg-[#FAF8F2] hover:border-[#172D28] hover:bg-[#172D28] text-[#172D28] hover:text-[#F5F2E9] inline-flex items-center gap-2 text-xs font-semibold transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.8-6.3L6.5 22H3.4l7.2-8.3L1 2h6.3l4.4 5.8L18.9 2zm-1.1 18h1.7L6.4 3.9H4.6L17.8 20z" />
              </svg>
              <span>X.com</span>
            </a>

            <a
              href={SOCIAL_LINKS.pinterest}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Japanese Balm on Pinterest"
              className="group h-11 px-4 rounded-[8px] border border-[#D8DDD4] bg-[#FAF8F2] hover:border-[#172D28] hover:bg-[#172D28] text-[#172D28] hover:text-[#F5F2E9] inline-flex items-center gap-2 text-xs font-semibold transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M12.2 2C6.5 2 3 5.7 3 9.9c0 2.3 1.2 4.3 3.1 5 .3.1.5 0 .6-.3l.3-1.1c.1-.3 0-.4-.2-.7-.6-.7-1-1.6-1-2.8 0-2.9 2.2-5.6 5.9-5.6 3.2 0 5.3 1.9 5.3 4.9 0 3.3-1.7 5.7-3.9 5.7-1.2 0-2.1-1-1.8-2.2.3-1.4 1-2.9 1-3.9 0-.9-.5-1.7-1.5-1.7-1.2 0-2.2 1.2-2.2 2.9 0 1 .4 1.8.4 1.8l-1.5 6.2c-.4 1.6-.1 3.7 0 3.9 0 .1.2.1.3 0 .1-.2 1.6-2 2.1-3.7l.7-2.6c.4.8 1.6 1.4 2.8 1.4 3.7 0 6.3-3.3 6.3-7.7C20.7 5.2 17 2 12.2 2z" />
              </svg>
              <span>Pinterest</span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message Japanese Balm on WhatsApp"
              className="h-11 px-4 rounded-[8px] border border-[#172D28] bg-[#172D28] hover:bg-[#10231E] text-[#F5F2E9] inline-flex items-center gap-2 text-xs font-semibold transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" strokeWidth={2} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Section 20 — Forest-Green Footer */}
      <footer className="bg-[#10231E] text-[#F5F2E9] pt-14 pb-24 lg:pb-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#BDA16F]/30">
            <div className="lg:col-span-4 space-y-4">
              <a href="#top" className="inline-flex items-center gap-2.5 text-white">
                <span className="w-5 h-5 rounded-[4px] border border-[#B92D39] bg-[#B92D39] text-white flex items-center justify-center text-[10px] font-semibold">
                  JB
                </span>
                <span className="font-serif text-xl font-semibold tracking-tight">
                  Japanese Balm
                </span>
              </a>
              <p className="text-sm leading-relaxed text-[#F5F2E9]/75 max-w-sm">
                Japanese Instant Pain Relief Soothing Massage Gel in Pakistan (50g), formulated with
                menthol, camphor, and eucalyptus oil—delivered with Free Cash on Delivery nationwide.
              </p>
              <p className="text-xs text-[#BDA16F]">
                External topical use only · Sealed 50g apothecary jar
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-2.5" aria-label="Official social profiles">
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Japanese Balm on Facebook"
                  title="Facebook"
                  className="w-9 h-9 rounded-[8px] border border-[#BDA16F]/35 bg-[#172D28]/65 hover:border-[#BDA16F] hover:bg-[#172D28] text-[#F5F2E9] hover:text-[#BDA16F] inline-flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.4v8h3.1z" />
                  </svg>
                </a>

                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Japanese Balm on Instagram"
                  title="Instagram"
                  className="w-9 h-9 rounded-[8px] border border-[#BDA16F]/35 bg-[#172D28]/65 hover:border-[#BDA16F] hover:bg-[#172D28] text-[#F5F2E9] hover:text-[#BDA16F] inline-flex items-center justify-center transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 stroke-current fill-none"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                  </svg>
                </a>

                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Subscribe to Japanese Balm on YouTube"
                  title="YouTube"
                  className="w-9 h-9 rounded-[8px] border border-[#BDA16F]/35 bg-[#172D28]/65 hover:border-[#BDA16F] hover:bg-[#172D28] text-[#F5F2E9] hover:text-[#BDA16F] inline-flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29.4 29.4 0 0 0 1.9 12a29.4 29.4 0 0 0 .5 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29.4 29.4 0 0 0 22.1 12a29.4 29.4 0 0 0-.5-4.8zM10 15.1V8.9l5.3 3.1-5.3 3.1z" />
                  </svg>
                </a>

                <a
                  href={SOCIAL_LINKS.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Japanese Balm on X"
                  title="X"
                  className="w-9 h-9 rounded-[8px] border border-[#BDA16F]/35 bg-[#172D28]/65 hover:border-[#BDA16F] hover:bg-[#172D28] text-[#F5F2E9] hover:text-[#BDA16F] inline-flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                    <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.8-6.3L6.5 22H3.4l7.2-8.3L1 2h6.3l4.4 5.8L18.9 2zm-1.1 18h1.7L6.4 3.9H4.6L17.8 20z" />
                  </svg>
                </a>

                <a
                  href={SOCIAL_LINKS.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Japanese Balm on Pinterest"
                  title="Pinterest"
                  className="w-9 h-9 rounded-[8px] border border-[#BDA16F]/35 bg-[#172D28]/65 hover:border-[#BDA16F] hover:bg-[#172D28] text-[#F5F2E9] hover:text-[#BDA16F] inline-flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M12.2 2C6.5 2 3 5.7 3 9.9c0 2.3 1.2 4.3 3.1 5 .3.1.5 0 .6-.3l.3-1.1c.1-.3 0-.4-.2-.7-.6-.7-1-1.6-1-2.8 0-2.9 2.2-5.6 5.9-5.6 3.2 0 5.3 1.9 5.3 4.9 0 3.3-1.7 5.7-3.9 5.7-1.2 0-2.1-1-1.8-2.2.3-1.4 1-2.9 1-3.9 0-.9-.5-1.7-1.5-1.7-1.2 0-2.2 1.2-2.2 2.9 0 1 .4 1.8.4 1.8l-1.5 6.2c-.4 1.6-.1 3.7 0 3.9 0 .1.2.1.3 0 .1-.2 1.6-2 2.1-3.7l.7-2.6c.4.8 1.6 1.4 2.8 1.4 3.7 0 6.3-3.3 6.3-7.7C20.7 5.2 17 2 12.2 2z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BDA16F] mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F5F2E9]/80">
                <li>
                  <a href="#product-intro" className="hover:text-white transition-colors">
                    Product Details
                  </a>
                </li>
                <li>
                  <a href="#uses" className="hover:text-white transition-colors">
                    Body Uses
                  </a>
                </li>
                <li>
                  <a href="#ingredients" className="hover:text-white transition-colors">
                    Ingredients
                  </a>
                </li>
                <li>
                  <a href="#how-to-use" className="hover:text-white transition-colors">
                    How to Use
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Product Price
                  </a>
                </li>
                <li>
                  <a href="#faqs" className="hover:text-white transition-colors">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BDA16F] mb-4">
                Customer Support
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F5F2E9]/80">
                <li>
                  <a
                    href={`tel:${SUPPORT_PHONE.replace(/\s+/g, '')}`}
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    Phone: {SUPPORT_PHONE}
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp: wa.me/923337237236
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="hover:text-white transition-colors"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    japanesebalm.store
                  </a>
                </li>
              </ul>

              <div className="mt-5 pt-4 border-t border-[#F5F2E9]/10 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#F5F2E9]/65">
                <button
                  type="button"
                  onClick={() => setActivePolicy('privacy')}
                  className="hover:text-[#BDA16F] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => setActivePolicy('delivery')}
                  className="hover:text-[#BDA16F] transition-colors cursor-pointer"
                >
                  Delivery Terms
                </button>
                <button
                  type="button"
                  onClick={() => setActivePolicy('returns')}
                  className="hover:text-[#BDA16F] transition-colors cursor-pointer"
                >
                  7-Day Support Policy
                </button>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BDA16F] mb-4">
                Order &amp; Connect
              </h3>
              <p className="text-sm text-[#F5F2E9]/80 leading-relaxed mb-4">
                Free Cash on Delivery across Pakistan within 3–4 working days.
              </p>
              <div className="flex flex-col gap-2.5">
                <a
                  href={ORDER_NOW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-4 rounded-[8px] bg-[#F5F2E9] text-[#172D28] hover:bg-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Order Now</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-4 rounded-[8px] border border-[#BDA16F]/40 hover:border-[#25D366] text-[#F5F2E9] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Order via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F5F2E9]/60">
            <p>© {new Date().getFullYear()} Japanese Balm · All rights reserved.</p>
            <p>Japanese Instant Pain Relief Soothing Massage Gel · 50g · Pakistan COD</p>
          </div>
        </div>
      </footer>

      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#10231E]/70 backdrop-blur-xs"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="bg-[#F5F2E9] text-[#242824] border border-[#D8DDD4] rounded-[10px] max-w-lg w-full p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D8DDD4]">
              <h3 id="policy-modal-title" className="font-serif text-2xl text-[#172D28]">
                {POLICY_CONTENT[activePolicy].title}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy dialog"
                className="w-9 h-9 rounded-[8px] border border-[#D8DDD4] flex items-center justify-center text-[#172D28] hover:bg-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#242824]/90">
              {POLICY_CONTENT[activePolicy].body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
