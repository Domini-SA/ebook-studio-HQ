import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { PRICE, stickyBar } from '@/shared/content';
import { ButtonLink } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Sticky buy bar (07, só abaixo de 768): azul-capa, preço em tungstênio, pacote em mono e o botão Light. Aparece
 * com fade de 120 ms quando o carimbo do herói sai por cima da tela e some quando o carimbo de preço (4 m) ou o
 * rodapé entram. 80 px de altura + a safe-area do iOS. A home reserva 80 px no fim para ela não cobrir conteúdo.
 */
export function StickyBuyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const stamp = document.querySelector('#hero-stamp');
    const hiders = [...document.querySelectorAll('#bundle, footer')];
    let passed = false;
    const covering = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === stamp) passed = !e.isIntersecting && e.boundingClientRect.top < 0;
        else if (e.isIntersecting) covering.add(e.target);
        else covering.delete(e.target);
      });
      setShow(passed && covering.size === 0);
    });
    [stamp, ...hiders].forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-line bg-bg-deep md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: duration.fast, ease: easing.standard }}
        >
          <div className="flex min-h-20 items-center justify-between gap-4 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <p className="leading-none">
              <span className="block display text-price-s text-highlight">{PRICE}</span>
              <span className="mt-1.5 block label">{stickyBar.meta}</span>
            </p>
            <ButtonLink href="/checkout" className="min-h-12 shrink-0 px-6">
              {stickyBar.cta}
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
