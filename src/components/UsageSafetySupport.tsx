import {
  AlertTriangle,
  ArrowUpRight,
  Info,
  Mail,
  MessageCircle,
  Phone,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  HOW_TO_USE_STEPS,
  ORDERING_TIMELINE,
  ORDER_NOW_URL,
  SAFETY_ROWS,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
  WHATSAPP_URL,
} from '../data/balmData';
import { SafeImage } from './SafeImage';

export function UsageSafetySupport() {
  return (
    <>
      {/* Section 15 — How to Use */}
      <section
        id="how-to-use"
        className="bg-[#FAF8F2] py-12 sm:py-16 lg:py-28 border-b border-[#D8DDD4]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-14">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667068] mb-3">
                Three-Step Application
              </p>
              <h2 className="font-serif text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.08] text-[#172D28]">
                How to Use <span className="italic font-normal">Japanese Balm</span>
              </h2>
            </div>
            <p className="text-sm text-[#667068] max-w-md">
              Apply a small pea-sized amount 2–3 times daily onto clean, unbroken skin and massage
              gently until absorbed.
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-10 left-[8%] right-[8%] h-px bg-[#D8DDD4] z-0"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 relative z-10">
              {HOW_TO_USE_STEPS.map((item, idx) => {
                const aspectClass =
                  idx === 0
                    ? 'aspect-[4/3]'
                    : idx === 1
                      ? 'aspect-[16/10]'
                      : 'aspect-[5/4]';

                return (
                  <article key={item.step} className="flex flex-col">
                    <div className="flex items-baseline justify-between mb-4 bg-[#FAF8F2] pr-3 w-fit">
                      <span className="font-serif text-[52px] sm:text-[60px] leading-none text-[#172D28]/20 tabular-nums select-none">
                        {item.step}
                      </span>
                    </div>

                    <div
                      className={`rounded-[10px] overflow-hidden border border-[#D8DDD4] bg-[#ECE7DA] ${aspectClass} mb-5`}
                    >
                      <SafeImage
                        src={item.image}
                        styleVariant={item.styleVariant}
                        alt={item.alt}
                        className="w-full h-full object-cover object-[50%_25%] transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>

                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#667068]">
                      {item.step} — {item.subtitle}
                    </p>
                    <h3 className="font-serif text-[26px] text-[#172D28] mt-1">{item.title}</h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#242824]/85 mt-2">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 16 — Safety and Precautions */}
      <section className="bg-[#E2E9DF] py-12 sm:py-16 lg:py-28 border-b border-[#D8DDD4]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="w-11 h-11 rounded-[8px] bg-[#172D28] text-[#F5F2E9] flex items-center justify-center mb-5">
                <ShieldCheck className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
              </div>

              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#172D28]/75 mb-2">
                Safety &amp; Precautions
              </p>
              <h2 className="font-serif text-[32px] sm:text-[40px] leading-[1.1] text-[#172D28]">
                Responsible <span className="italic font-normal">External</span> Use
              </h2>

              <p className="mt-4 text-[15px] leading-relaxed text-[#242824]/90">
                Japanese Balm is formulated exclusively for topical external massage on clean,
                healthy, unbroken skin. Please review every safety notice carefully before first
                application.
              </p>
            </div>

            <div className="lg:col-span-8 bg-[#FAF8F2] border border-[#D8DDD4] rounded-[10px] divide-y divide-[#D8DDD4]">
              {SAFETY_ROWS.map((row) => {
                const isCritical = row.level === 'critical';
                const isWarning = row.level === 'warning';
                const Icon = isCritical
                  ? ShieldAlert
                  : isWarning
                    ? AlertTriangle
                    : Info;

                return (
                  <div key={row.title} className="p-5 sm:p-6 flex items-start gap-4">
                    <div
                      className={`w-9 h-9 rounded-[8px] flex items-center justify-center shrink-0 mt-0.5 border ${
                        isCritical
                          ? 'border-[#B92D39]/30 bg-[#B92D39]/10 text-[#B92D39]'
                          : isWarning
                            ? 'border-[#9A6700]/30 bg-[#BDA16F]/20 text-[#8A5A00]'
                            : 'border-[#D8DDD4] bg-[#E2E9DF]/60 text-[#172D28]'
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-semibold text-[#172D28]">{row.title}</h3>
                      <p className="text-sm leading-relaxed text-[#242824]/85 mt-1">{row.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 17 — Ordering and Customer Support */}
      <section className="bg-[#172D28] bg-grain-dark text-[#F5F2E9] py-12 sm:py-16 lg:py-28 border-b border-[#10231E]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BDA16F] mb-3">
                Cash on Delivery Process
              </p>
              <h2 className="font-serif text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.08] text-white">
                How Ordering <span className="italic font-normal text-[#BDA16F]">Works</span>
              </h2>

              <ol className="mt-8 divide-y divide-[#F5F2E9]/15 border-t border-b border-[#F5F2E9]/15">
                {ORDERING_TIMELINE.map((step) => (
                  <li key={step.step} className="py-5 flex items-start gap-5">
                    <span className="font-serif text-2xl text-[#BDA16F] tabular-nums shrink-0 leading-none pt-0.5">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="text-[17px] font-semibold text-white">{step.title}</h3>
                      <p className="text-sm text-[#F5F2E9]/75 mt-1 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="lg:col-span-5 bg-[#F5F2E9] text-[#242824] rounded-[10px] p-6 sm:p-8 border border-[#D8DDD4]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667068]">
                Direct Assistance &amp; Policy
              </p>
              <h3 className="font-serif text-[28px] leading-tight text-[#172D28] mt-1.5">
                Customer Support Desk
              </h3>
              <p className="text-sm leading-relaxed text-[#242824]/85 mt-3">
                All sealed, unopened jars are covered by our <strong>7-day support policy</strong>,
                subject to standard return and inspection terms. Reach our team directly for order
                updates or delivery queries.
              </p>

              <div className="mt-6 space-y-3.5 pt-5 border-t border-[#D8DDD4] text-sm">
                <a
                  href={`tel:${SUPPORT_PHONE.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 text-[#172D28] hover:text-[#B92D39] transition-colors font-medium"
                >
                  <Phone className="w-4 h-4 shrink-0" strokeWidth={1.7} />
                  <span className="tabular-nums">{SUPPORT_PHONE}</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#172D28] hover:text-[#10231E] transition-colors font-medium"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" strokeWidth={2} />
                  <span>WhatsApp Support ({SUPPORT_PHONE})</span>
                </a>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="flex items-center gap-3 text-[#172D28] hover:text-[#B92D39] transition-colors font-medium"
                >
                  <Mail className="w-4 h-4 shrink-0" strokeWidth={1.7} />
                  <span>{SUPPORT_EMAIL}</span>
                </a>
              </div>

              <div className="mt-7 pt-5 border-t border-[#D8DDD4] flex flex-col sm:flex-row gap-3">
                <a
                  href={ORDER_NOW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-11 px-5 rounded-[8px] bg-[#172D28] hover:bg-[#10231E] text-[#F5F2E9] text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Order Now</span>
                  <ArrowUpRight className="w-4 h-4 text-[#BDA16F]" aria-hidden="true" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-11 px-5 rounded-[8px] border border-[#172D28]/25 bg-white hover:border-[#25D366] text-[#172D28] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
