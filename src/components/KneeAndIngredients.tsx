import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, Check, ChevronDown } from 'lucide-react';
import {
  BOTANICAL_INGREDIENTS,
  IMAGES,
  KNEE_TIMELINE,
  TRANSPARENCY_PANEL_DATA,
} from '../data/balmData';
import { SafeImage } from './SafeImage';

export function KneeAndIngredients() {
  const [transparencyOpen, setTransparencyOpen] = useState(true);

  return (
    <>
      {/* Section 09 — Knee Massage Editorial Feature */}
      <section className="bg-white py-12 sm:py-16 lg:py-28 border-b border-[#D8DDD4]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0">
            <div className="lg:col-start-1 lg:col-end-8 lg:row-start-1 relative">
              <div className="rounded-[10px] overflow-hidden border border-[#D8DDD4] bg-[#ECE7DA] aspect-[16/10] lg:aspect-[16/11]">
                <SafeImage
                  src={IMAGES.kneeLifestyle}
                  alt="Hands gently applying soothing Japanese Balm onto a knee in a sunlit room"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-start-7 lg:col-end-13 lg:row-start-1 relative z-10 lg:my-6 bg-[#F5F2E9] border border-[#D8DDD4] rounded-[10px] p-6 sm:p-8 lg:p-10"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667068] mb-2.5">
                Focused Massage Ritual
              </p>
              <h2 className="font-serif text-[28px] sm:text-[36px] leading-[1.12] text-[#172D28]">
                A Mindful <span className="italic font-normal">Knee &amp; Joint</span> Massage Guide
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#242824]/85">
                Daily walking, stairs, and long hours standing place steady demand on your knees.
                Pair gentle circular massage with the cooling botanical aroma of Japanese Balm as
                part of an unhurried evening wind-down.
              </p>

              <ol className="mt-7 relative space-y-5 before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-px before:bg-[#D8DDD4]">
                {KNEE_TIMELINE.map((item) => (
                  <li key={item.step} className="relative pl-8">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1 w-[19px] h-[19px] rounded-full bg-[#F5F2E9] border border-[#172D28] flex items-center justify-center text-[9px] font-semibold text-[#172D28] tabular-nums"
                    >
                      {item.step}
                    </span>
                    <h3 className="font-serif text-[18px] text-[#172D28] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-[#242824]/80 mt-0.5">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-7 pt-5 border-t border-[#D8DDD4] flex items-start gap-2.5 text-xs leading-relaxed text-[#242824]/85">
                <AlertCircle
                  className="w-4 h-4 text-[#B92D39] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <p>
                  <strong className="font-semibold text-[#172D28]">Safety Note:</strong> Apply only
                  on intact skin. Never bandage tightly or place hot water bottles or heating pads
                  over treated knees.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 10 — Botanical Ingredients Experience */}
      <section
        id="ingredients"
        className="bg-[#FAF8F2] py-12 sm:py-16 lg:py-28 border-b border-[#D8DDD4]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-10 lg:mb-16">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667068] mb-3">
              Active Botanical Trio
            </p>
            <h2 className="font-serif text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.08] text-[#172D28]">
              Three Honest Ingredients, <span className="italic font-normal">Balanced</span> by Nature
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#242824]/85">
              Every 50g jar relies on proven aromatic botanicals—selected for crisp cooling clarity,
              gentle warming balance, and smooth absorption without harsh synthetic dyes.
            </p>
          </div>

          <div className="divide-y divide-[#D8DDD4] border-t border-b border-[#D8DDD4]">
            {BOTANICAL_INGREDIENTS.map((ing, idx) => {
              const imageFirst = idx % 2 === 1;
              return (
                <article
                  key={ing.number}
                  className="py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div
                    className={`lg:col-span-6 space-y-4 ${
                      imageFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#667068]">
                      <span className="text-[#B92D39] tabular-nums">{ing.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ing.origin}</span>
                    </div>

                    <h3 className="font-serif text-[32px] sm:text-[40px] leading-tight text-[#172D28]">
                      {ing.name}
                    </h3>

                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#172D28]/75">
                      Role: {ing.role}
                    </p>

                    <p className="text-[15px] sm:text-base leading-[1.7] text-[#242824]/85 max-w-xl">
                      {ing.description}
                    </p>

                    <ul className="pt-2 space-y-2">
                      {ing.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-center gap-2.5 text-sm text-[#172D28]"
                        >
                          <Check className="w-4 h-4 text-[#172D28] shrink-0" strokeWidth={1.8} />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`lg:col-span-6 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="rounded-[10px] overflow-hidden border border-[#D8DDD4] bg-[#ECE7DA] aspect-[4/3]">
                      <SafeImage
                        src={ing.image}
                        styleVariant={ing.styleVariant}
                        alt={ing.alt}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 11 — Ingredient Transparency Panel */}
      <section className="bg-[#F5F2E9] py-12 sm:py-16 lg:py-24 border-b border-[#D8DDD4]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="bg-white border border-[#D8DDD4] rounded-[10px] overflow-hidden">
            <button
              type="button"
              onClick={() => setTransparencyOpen((prev) => !prev)}
              aria-expanded={transparencyOpen}
              aria-controls="transparency-panel-content"
              className="w-full px-6 sm:px-8 py-6 flex items-center justify-between gap-4 text-left hover:bg-[#FAF8F2] transition-colors cursor-pointer"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667068]">
                  Full Label &amp; Buyer Verification
                </p>
                <h2 className="font-serif text-[26px] sm:text-[32px] leading-snug text-[#172D28] mt-1">
                  Ingredient Transparency &amp; Pre-Purchase Checklist
                </h2>
              </div>
              <span className="w-10 h-10 rounded-[8px] border border-[#D8DDD4] flex items-center justify-center text-[#172D28] shrink-0">
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    transparencyOpen ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>

            <div
              id="transparency-panel-content"
              className={transparencyOpen ? 'block border-t border-[#D8DDD4]' : 'hidden'}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#D8DDD4]">
                <div className="lg:col-span-7 p-6 sm:p-8">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#667068] mb-4">
                    Formulation &amp; Packaging Details
                  </h3>
                  <dl className="divide-y divide-[#D8DDD4]">
                    {TRANSPARENCY_PANEL_DATA.formulationSpecs.map((row) => (
                      <div
                        key={row.item}
                        className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                      >
                        <dt className="sm:col-span-4 text-sm font-semibold text-[#172D28]">
                          {row.item}
                        </dt>
                        <dd className="sm:col-span-8 text-sm text-[#242824]/85">{row.detail}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 bg-[#FAF8F2]">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#667068] mb-4">
                    4-Point Delivery Verification Checklist
                  </h3>
                  <ul className="space-y-4">
                    {TRANSPARENCY_PANEL_DATA.buyingChecklist.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-[#242824]/90">
                        <span className="w-5 h-5 rounded-[4px] bg-[#E2E9DF] text-[#172D28] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
