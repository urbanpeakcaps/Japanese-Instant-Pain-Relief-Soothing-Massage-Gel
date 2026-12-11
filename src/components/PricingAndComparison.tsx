import {
  ArrowUpRight,
  Check,
  ExternalLink,
  Info,
  MessageCircle,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  BENEFITS_VS_LIMITATIONS,
  BUYING_GUIDE_ROWS,
  IMAGES,
  ORDER_NOW_URL,
  PRODUCT_DETAILS,
  SITE_URL,
  UNIT_PRICE,
  WHATSAPP_URL,
  formatPKR,
} from '../data/balmData';
import { SafeImage } from './SafeImage';

export function PricingAndComparison() {
  return (
    <>
      {/* Section 12 — Normal Standard Product Pricing & Order Showcase */}
      <section
        id="pricing"
        className="bg-white py-12 sm:py-16 lg:py-28 border-b border-[#D8DDD4]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667068] mb-3">
                Official Product Pricing
              </p>
              <h2 className="font-serif text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.08] text-[#172D28]">
                Order <span className="italic font-normal">Japanese Balm</span> (50g) Today
              </h2>
            </div>
            <p className="text-sm text-[#667068] max-w-sm">
              Simple, transparent pricing with zero courier charges anywhere in Pakistan via Cash
              on Delivery.
            </p>
          </div>

          <div className="bg-[#FAF8F2] border border-[#D8DDD4] rounded-[10px] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Image Frame */}
            <div className="lg:col-span-6 bg-[#E2E9DF]/45 p-6 sm:p-8 flex items-center justify-center">
              <div className="w-full aspect-[4/3] rounded-[8px] overflow-hidden border border-[#D8DDD4] bg-[#F5F2E9]">
                <SafeImage
                  src={IMAGES.attachedMain}
                  styleVariant="full"
                  alt="Japanese Balm Soothing Massage Gel 50g gold-cap jar and protective red box"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Standard Pricing Details & Order Now CTA */}
            <div className="lg:col-span-6 p-6 sm:p-10 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#D8DDD4]">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#667068]">
                      {PRODUCT_DETAILS.weightLabel}
                    </p>
                    <h3 className="font-serif text-[28px] sm:text-[32px] text-[#172D28] mt-1">
                      {PRODUCT_DETAILS.name}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-serif text-[36px] sm:text-[42px] leading-none text-[#172D28] tabular-nums block">
                      {formatPKR(UNIT_PRICE)}
                    </span>
                    <span className="text-xs text-[#667068] mt-1 block">Free Delivery</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-[#242824]/85">
                  {PRODUCT_DETAILS.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <Check
                        className="w-4 h-4 text-[#172D28] shrink-0 mt-0.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-[#D8DDD4] text-xs text-[#667068]">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#172D28] shrink-0" />
                    <span>3–4 Working Days Delivery</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#172D28] shrink-0" />
                    <span>7-Day Unopened Support Policy</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D8DDD4] flex flex-col sm:flex-row gap-3">
                <a
                  href={ORDER_NOW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-12 px-6 rounded-[8px] bg-[#172D28] hover:bg-[#10231E] text-[#F5F2E9] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Order Now — {formatPKR(UNIT_PRICE)}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#BDA16F]" aria-hidden="true" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-12 px-6 rounded-[8px] border border-[#172D28]/25 bg-white hover:border-[#25D366] text-[#172D28] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Order via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 13 — Benefits and Limitations */}
      <section className="bg-[#F5F2E9] py-12 sm:py-16 lg:py-28 border-b border-[#D8DDD4]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-10 lg:mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667068] mb-3">
              Balanced Product Honesty
            </p>
            <h2 className="font-serif text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.08] text-[#172D28]">
              Realistic Expectations &amp; <span className="italic font-normal">Clear</span> Limits
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 md:divide-x divide-[#D8DDD4] border-t border-b border-[#D8DDD4]">
            <div className="py-8 md:pr-10">
              <div className="flex items-center gap-2.5 mb-6">
                <Check className="w-5 h-5 text-[#172D28]" strokeWidth={1.8} aria-hidden="true" />
                <h3 className="font-serif text-[26px] text-[#172D28]">What to Expect</h3>
              </div>

              <div className="space-y-6">
                {BENEFITS_VS_LIMITATIONS.expect.map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#172D28] shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-[15px] font-semibold text-[#172D28]">{item.title}</h4>
                      <p className="text-sm leading-relaxed text-[#242824]/85 mt-1">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="py-8 md:pl-10 border-t md:border-t-0 border-[#D8DDD4]">
              <div className="flex items-center gap-2.5 mb-6">
                <Info className="w-5 h-5 text-[#B92D39]" strokeWidth={1.8} aria-hidden="true" />
                <h3 className="font-serif text-[26px] text-[#172D28]">Important Limitations</h3>
              </div>

              <div className="space-y-6">
                {BENEFITS_VS_LIMITATIONS.limitations.map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#B92D39] shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-[15px] font-semibold text-[#172D28]">{item.title}</h4>
                      <p className="text-sm leading-relaxed text-[#242824]/85 mt-1">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 14 — Product Buying Guide */}
      <section className="bg-white py-12 sm:py-16 lg:py-28 border-b border-[#D8DDD4]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667068] mb-3">
                Smart Comparison
              </p>
              <h2 className="font-serif text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.1] text-[#172D28]">
                Product Buying Guide
              </h2>
            </div>

            <a
              href={SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#172D28] hover:text-[#B92D39] transition-colors shrink-0"
            >
              <span>Official Store: japanesebalm.store</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="overflow-x-auto border border-[#D8DDD4] rounded-[10px]">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="bg-[#172D28] text-[#F5F2E9] text-xs uppercase tracking-[0.12em]">
                  <th scope="col" className="py-4 px-5 font-semibold">
                    Evaluation Criteria
                  </th>
                  <th scope="col" className="py-4 px-5 font-semibold bg-[#10231E] text-[#BDA16F]">
                    Japanese Balm (50g)
                  </th>
                  <th scope="col" className="py-4 px-5 font-semibold text-[#F5F2E9]/80">
                    Generic Local Rubs
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8DDD4] text-sm">
                {BUYING_GUIDE_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#FAF8F2]/60 transition-colors">
                    <th scope="row" className="py-4 px-5 font-semibold text-[#172D28] w-[26%]">
                      {row.feature}
                    </th>
                    <td className="py-4 px-5 font-medium text-[#172D28] bg-[#E2E9DF]/35 w-[39%]">
                      {row.japaneseBalm}
                    </td>
                    <td className="py-4 px-5 text-[#667068] w-[35%]">{row.genericBalm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
