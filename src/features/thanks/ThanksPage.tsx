import { motion } from 'motion/react';

import { readOrder, refundUntil } from '@/features/checkout/api';
import { FEATURED, productBySlug } from '@/shared/catalog';
import { REFUND_DAYS, thanks } from '@/shared/content';
import { ButtonLink, cn, container, Eyebrow, Lines, StampRow, SymbolPaths } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { useDraw } from '@/shared/motion/useDraw';
import { useLocation } from '@/shared/router';

/** "A planta acesa" (06): as peças em tungstênio se desenham do sujeito para fora. */
function LitPlan() {
  const draw = useDraw('mount');
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 300 150"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      className="w-full max-w-[22rem] text-highlight"
      {...draw}
    >
      <SymbolPaths name="softbox" x={40} y={40} size={64} order={2} />
      <SymbolPaths name="subject" x={150} y={66} size={120} order={0} />
      <SymbolPaths name="reflector" x={262} y={66} size={70} order={3} />
      <SymbolPaths name="camera" x={74} y={126} size={40} order={3} />
    </motion.svg>
  );
}

/*
 * /thanks (06): valor pago, "THE LIGHT IS ON. YOUR FILES ARE READY.", "Open my library", ajuda se o e-mail não chegar
 * e o carimbo do pedido. 1024: carimbo desce para baixo do texto. Sem ?ref= não confirma nada.
 */
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref')?.slice(0, 40);
  const order = readOrder();
  const mine = order && order.id === ref ? order : null;
  const product = productBySlug(mine?.product) ?? productBySlug(FEATURED.slug)!;
  const at = mine ? new Date(mine.at) : new Date();
  const bundle = product.ebooks.length > 1;

  if (!ref) {
    return (
      <main id="content" className="min-h-[calc(100svh-3.5rem)] bg-bg plan-grid">
        <motion.div variants={cascade} initial="hidden" animate="shown" className={cn(container, 'py-16 md:py-24')}>
          <motion.div variants={cascadeItem}>
            <Eyebrow>{thanks.none.eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-4 display text-h1">
            <Lines lines={thanks.none.title} />
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-6 max-w-[36rem] text-body-l">
            {thanks.none.body}
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/access">{thanks.none.library}</ButtonLink>
            <ButtonLink href="/#ebooks" variant="outline">
              {thanks.none.home}
            </ButtonLink>
          </motion.div>
        </motion.div>
      </main>
    );
  }

  return (
    <main id="content" className="min-h-[calc(100svh-3.5rem)] bg-bg plan-grid">
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className={cn(
          container,
          'grid gap-10 py-12 md:py-20 xl:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] xl:items-end xl:gap-16',
        )}
      >
        <div>
          <motion.div variants={cascadeItem}>
            <Eyebrow>{thanks.eyebrow(product.price)}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-4 display text-h1">
            <Lines lines={thanks.title} />
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-6 max-w-[34rem] text-body-l">
            {thanks.body}
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-8">
            <ButtonLink href="/access">{thanks.library}</ButtonLink>
          </motion.div>
          <motion.p variants={cascadeItem} className="mt-6 max-w-[30rem] text-body-s text-text-soft-on-bg">
            {thanks.note}
          </motion.p>
        </div>

        <motion.div variants={cascadeItem} className="flex flex-col gap-8">
          <LitPlan />
          <section aria-labelledby="order-title" className="border-2 border-line bg-bg">
            <h2 id="order-title" className="px-4 py-3 display text-[1.75rem] leading-none">
              {thanks.order(ref)}
            </h2>
            <dl>
              {thanks
                .rows(
                  product.title,
                  bundle ? thanks.filesBundle : thanks.filesOne,
                  thanks.paidValue(product.price),
                  refundUntil(at, REFUND_DAYS),
                )
                .map((r) => (
                  <StampRow key={r.key} k={r.key}>
                    {r.value}
                  </StampRow>
                ))}
            </dl>
          </section>
        </motion.div>
      </motion.div>
    </main>
  );
}
