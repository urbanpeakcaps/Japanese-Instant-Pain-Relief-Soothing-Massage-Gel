import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  BENTO_USES,
  IMAGES,
  ORDER_NOW_URL,
  UNIT_PRICE,
  formatPKR,
} from '../data/balmData';
import { SafeImage } from './SafeImage';

export function ProductUsesBento() {
  const [backUse, neckUse, muscleUse, kneeUse, feetUse] = BENTO_USES;

  return (
    <>
      {/* Section 07 — Product Uses Bento Grid */}
      <section
        id="uses"
        className="bg-[#F5F2E9] py-12 sm:py-16 lg:py-28 border-b border-[#D8DDD4]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 lg:mb-14">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667068] mb-3">
                Targeted Topical Massage
              </p>
              <h2 className="font-serif text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.08] text-[#172D28]">
                Where <span className="italic font-normal">Japanese Balm</span> Fits Your Routine
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] sm:text-base leading-relaxed text-[#242824]/80">
                Each 50g jar delivers refreshing cooling comfort across five everyday tension
                areas—absorbing smoothly without sticky residue.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
            {/* Tile 1: Lower & Upper Back */}
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4 }}
              className="md:col-span-7 bg-white border border-[#D8DDD4] rounded-[10px] overflow-hidden grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-6 aspect-[4/3] sm:aspect-auto sm:h-full overflow-hidden bg-[#ECE7DA]">
                <SafeImage
                  src={backUse.image ?? IMAGES.backLifestyle}
                  styleVariant={backUse.styleVariant ?? 'full'}
                  alt={backUse.alt ?? backUse.area}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
              </div>
              <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#667068]">
                    {backUse.kicker}
                  </p>
                  <h3 className="font-serif text-[26px] leading-snug text-[#172D28] mt-2">
                    {backUse.area}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#242824]/85 mt-3">
                    {backUse.description}
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-[#D8DDD4] text-xs font-medium text-[#172D28]">
                  Tip: {backUse.tip}
                </p>
              </div>
            </motion.article>

            {/* Tile 2: Neck & Shoulders */}
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="md:col-span-5 bg-[#FAF8F2] border border-[#D8DDD4] rounded-[10px] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECE7DA]">
                <SafeImage
                  src={neckUse.image ?? IMAGES.neckLifestyle}
                  styleVariant={neckUse.styleVariant ?? 'full'}
                  alt={neckUse.alt ?? neckUse.area}
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#667068]">
                    {neckUse.kicker}
                  </p>
                  <h3 className="font-serif text-[24px] leading-snug text-[#172D28] mt-1.5">
                    {neckUse.area}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#242824]/85 mt-2.5">
                    {neckUse.description}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#D8DDD4] text-xs font-medium text-[#172D28]">
                  {neckUse.tip}
                </p>
              </div>
            </motion.article>

            {/* Tile 3: Shoulders & Upper Muscles — Soft Sage Card with Shoulder Photo */}
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="md:col-span-4 bg-[#E2E9DF] border border-[#D8DDD4] rounded-[10px] overflow-hidden flex flex-col justify-between relative"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#D8DDD4]">
                <SafeImage
                  src={muscleUse.image ?? IMAGES.shoulderLifestyle}
                  styleVariant={muscleUse.styleVariant ?? 'full'}
                  alt={muscleUse.alt ?? muscleUse.area}
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#172D28]/70">
                    {muscleUse.kicker}
                  </p>
                  <h3 className="font-serif text-[25px] leading-tight text-[#172D28] mt-1.5">
                    {muscleUse.area}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#242824]/85 mt-2.5">
                    {muscleUse.description}
                  </p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-[#172D28]/15">
                  <p className="text-xs font-semibold text-[#172D28]">Best Practice</p>
                  <p className="text-xs text-[#242824]/80 mt-0.5">{muscleUse.tip}</p>
                </div>
              </div>
            </motion.article>

            {/* Tile 4: Knees & Legs */}
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="md:col-span-5 bg-white border border-[#D8DDD4] rounded-[10px] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#ECE7DA]">
                <SafeImage
                  src={kneeUse.image ?? IMAGES.kneeLifestyle}
                  styleVariant={kneeUse.styleVariant ?? 'full'}
                  alt={kneeUse.alt ?? kneeUse.area}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#667068]">
                    {kneeUse.kicker}
                  </p>
                  <h3 className="font-serif text-[24px] leading-snug text-[#172D28] mt-1.5">
                    {kneeUse.area}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#242824]/85 mt-2.5">
                    {kneeUse.description}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#D8DDD4] text-xs font-medium text-[#172D28]">
                  {kneeUse.tip}
                </p>
              </div>
            </motion.article>

            {/* Tile 5: Feet & Calves — Forest Green Card */}
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="md:col-span-3 bg-[#172D28] text-[#F5F2E9] border border-[#172D28] rounded-[10px] overflow-hidden flex flex-col justify-between"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#10231E]">
                <SafeImage
                  src={feetUse.image ?? IMAGES.eucalyptusMacro}
                  styleVariant={feetUse.styleVariant ?? 'full'}
                  alt={feetUse.alt ?? feetUse.area}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BDA16F]">
                    {feetUse.kicker}
                  </p>
                  <h3 className="font-serif text-[22px] leading-snug text-white mt-1.5">
                    {feetUse.area}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[#F5F2E9]/80 mt-2">
                    {feetUse.description}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#F5F2E9]/15 text-[11px] text-[#BDA16F]">
                  {feetUse.tip}
                </p>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* Section 08 — Editorial Purchase Banner */}
      <section className="bg-[#E2E9DF] border-b border-[#D8DDD4] py-12 sm:py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#172D28]/75 mb-3">
                Nationwide Cash on Delivery · Zero Courier Fee
              </p>
              <h2 className="font-serif text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.05] tracking-[-0.02em] text-[#172D28]">
                Botanical Calm, <span className="italic font-normal">Delivered</span> to Your Door
              </h2>
              <p className="mt-4 text-base text-[#242824]/85 max-w-xl leading-relaxed">
                Order your sealed 50g jar of Japanese Balm Soothing Massage Gel for{' '}
                <strong className="font-semibold text-[#172D28] tabular-nums">
                  {formatPKR(UNIT_PRICE)}
                </strong>
                . Delivered across Pakistan within 3–4 working days via Free Cash on Delivery.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={ORDER_NOW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-6 rounded-[8px] bg-[#172D28] hover:bg-[#10231E] text-[#F5F2E9] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <span>Order Now — {formatPKR(UNIT_PRICE)}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#BDA16F]" aria-hidden="true" />
                </a>
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#172D28] hover:text-[#B92D39] transition-colors"
                >
                  <span>View Product Details</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="w-full max-w-[340px] bg-[#F5F2E9] border border-[#D8DDD4] rounded-[10px] p-3">
                <div className="aspect-[4/3] rounded-[6px] overflow-hidden">
                  <SafeImage
                    src={IMAGES.attachedMain}
                    styleVariant="box-focus"
                    alt="Japanese Balm 50g box and jar ready for Cash on Delivery"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1 text-xs text-[#667068]">
                  <span className="font-semibold text-[#172D28]">50g Sealed Jar</span>
                  <span className="tabular-nums font-semibold text-[#172D28]">
                    {formatPKR(UNIT_PRICE)} · Free COD
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
