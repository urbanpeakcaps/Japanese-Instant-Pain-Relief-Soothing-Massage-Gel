/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight } from 'lucide-react';
import { AnnouncementAndHeader } from './components/AnnouncementAndHeader';
import { EditorialHero } from './components/EditorialHero';
import { TrustAndIntro } from './components/TrustAndIntro';
import { ProductUsesBento } from './components/ProductUsesBento';
import { KneeAndIngredients } from './components/KneeAndIngredients';
import { PricingAndComparison } from './components/PricingAndComparison';
import { UsageSafetySupport } from './components/UsageSafetySupport';
import { FaqSocialFooter } from './components/FaqSocialFooter';
import { ORDER_NOW_URL, UNIT_PRICE, formatPKR } from './data/balmData';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2E9] text-[#242824]">
      <AnnouncementAndHeader />

      <main className="flex-1">
        <EditorialHero />

        <TrustAndIntro />

        <ProductUsesBento />

        <KneeAndIngredients />

        <PricingAndComparison />

        <UsageSafetySupport />
      </main>

      <FaqSocialFooter />

      {/* Compact Mobile Sticky Order Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#F5F2E9]/95 backdrop-blur-md border-t border-[#D8DDD4] px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#172D28] truncate">
            Japanese Balm 50g ·{' '}
            <span className="tabular-nums">{formatPKR(UNIT_PRICE)}</span>
          </p>
          <p className="text-[11px] text-[#667068] truncate">Free COD · 3–4 working days</p>
        </div>
        <a
          href={ORDER_NOW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="h-10 px-4 rounded-[8px] bg-[#172D28] hover:bg-[#10231E] text-[#F5F2E9] text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
        >
          <span>Order Now</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#BDA16F]" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
