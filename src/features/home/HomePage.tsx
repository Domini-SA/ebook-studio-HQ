import { useMeterSections } from '@/shared/motion/meter';
import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { Catalog } from './sections/Catalog';
import { Hero } from './sections/Hero';
import { Faq, Pricing, Refund } from './sections/Offer';
import { Sample } from './sections/Sample';
import { Who } from './sections/Who';

// Ordem do 06: herói (0 m) · ebooks (2 m) · amostra · para quem é · preço (4 m) · reembolso · FAQ (6 m).
export function HomePage() {
  useMeterSections();
  return (
    <>
      <main id="content">
        <Hero />
        <Catalog />
        <Sample />
        <Who />
        <Pricing />
        <Refund />
        <Faq />
      </main>
      <StickyBuyBar />
    </>
  );
}
