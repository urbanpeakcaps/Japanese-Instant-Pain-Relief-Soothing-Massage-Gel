import { motion } from 'motion/react';
import { Headphones, PackageCheck, Truck, Wallet } from 'lucide-react';
import { IMAGES, PRODUCT_SPECS } from '../data/balmData';
import { SafeImage } from './SafeImage';

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: 'Free Nationwide Delivery',
    detail: 'Zero shipping charges across Pakistan',
  },
  {
    icon: Wallet,
    title: 'Cash on Delivery',
    detail: 'Pay in cash when your parcel arrives',
  },
  {
    icon: PackageCheck,
    title: 'Sealed 50g Packaging',
    detail: 'Tamper-evident jar inside protective box',
  },
  {
    icon: Headphones,
    title: 'WhatsApp Customer Support',
    detail: 'Direct assistance on 0333 7237236',
  },
];

export function TrustAndIntro() {
  return (
    <>
      {/* Section 04 — Static Trust Bar */}
      <section aria-label="Store assurances" className="bg-[#FAF8F2] border-b border-[#D8DDD4]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D8DDD4]">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="py-5 sm:py-6 px-2 sm:px-5 first:sm:pl-0 last:sm:pr-0 flex items-center gap-3.5"
                >
                  <div className="w-9 h-9 rounded-[8px] border border-[#D8DDD4] bg-[#F5F2E9] flex items-center justify-center shrink-0 text-[#172D28]">
                    <Icon className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-[#172D28] leading-snug">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#667068] mt-0.5 leading-snug">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 05 — Editorial Product Introduction */}
      <section
        id="product-intro"
        className="bg-white py-12 sm:py-16 lg:py-28 border-b border-[#D8DDD4]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 flex flex-col justify-between"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667068] mb-3">
                Product Introduction
              </p>
              <h2 className="font-serif text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.08] tracking-[-0.015em] text-[#172D28]">
                Soothing <span className="italic font-normal">Massage Gel</span> for Everyday
                Comfort
              </h2>

              <div className="mt-8 pt-6 border-t border-[#D8DDD4] flex items-baseline gap-4">
                <span className="font-serif text-[56px] sm:text-[68px] leading-none tracking-[-0.03em] text-[#172D28] tabular-nums">
                  50g
                </span>
                <div className="text-xs leading-relaxed text-[#667068]">
                  <p className="font-semibold text-[#242824] uppercase tracking-[0.12em]">
                    Net Apothecary Weight
                  </p>
                  <p>Approximately 45–60 targeted topical applications per jar</p>
                </div>
              </div>
            </motion.div>

            {/* Center: Uploaded Japanese Balm Jar on Natural Wood Bark */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4"
            >
              <div className="rounded-[10px] overflow-hidden border border-[#D8DDD4] bg-[#F5F2E9] aspect-[4/3]">
                <SafeImage
                  src={IMAGES.jarWoodShowcase}
                  alt="Japanese Balm 50g gold-cap soothing massage gel jar on natural wood bark"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#242824]/85"
            >
              <p>
                Available as a{' '}
                <strong>Japanese Instant Pain Relief Soothing Massage Gel in Pakistan</strong>, our
                50g apothecary formula brings together crystalline menthol, camphor, and eucalyptus
                essential oil in a smooth, cooling balm-gel texture.
              </p>
              <p>
                Unlike heavy greasy rubs that stain clothing and bedsheets, a pea-sized portion
                melts effortlessly between your fingertips and glides cleanly over tight shoulders,
                back, knees, and tired calves.
              </p>
              <p className="text-[13px] font-medium text-[#172D28] pt-2">
                External topical use only · Fast absorption · Sealed 50g jar
              </p>
            </motion.div>
          </div>

          <div className="mt-12 lg:mt-16 border-t border-b border-[#D8DDD4]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#D8DDD4]">
              {PRODUCT_SPECS.map((spec, idx) => (
                <div
                  key={spec.label}
                  className={`py-5 px-0 sm:px-6 ${
                    idx % 3 === 0 ? 'lg:pl-0' : ''
                  } ${idx >= 3 ? 'lg:border-t lg:border-[#D8DDD4]' : ''} ${
                    idx >= 2 ? 'sm:border-t sm:border-[#D8DDD4] lg:border-t-0' : ''
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#667068]">
                    {spec.label}
                  </p>
                  <p className="mt-1.5 text-[15px] font-semibold text-[#172D28]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
