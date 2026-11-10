import { motion } from 'motion/react';

import { BUNDLE, EBOOKS } from '@/shared/catalog';
import { BUNDLE_PRICE, bundleCta, faq, pricing, refund, stamp } from '@/shared/content';
import {
  CheckIcon,
  cn,
  EbookMockup,
  Eyebrow,
  FaqList,
  Lines,
  PriceStamp,
  Reveal,
  Section,
} from '@/shared/design-system';
import { beamDotVariants, drawVariants } from '@/shared/motion/tokens';
import { useDraw } from '@/shared/motion/useDraw';
import { Link } from '@/shared/router';

import { FeaturedStamp } from './Hero';

/** Carimbo do pacote (07, Price tag "All four ebooks"). */
export function BundleStamp({ className, headingLevel }: { className?: string; headingLevel?: 'h2' | 'h3' }) {
  return (
    <PriceStamp
      className={className}
      headingLevel={headingLevel}
      title={BUNDLE.title}
      cells={[
        [stamp.format, stamp.formatValue],
        [stamp.ebooks, String(EBOOKS.length)],
        [stamp.pages, String(BUNDLE.pages)],
      ]}
      price={BUNDLE_PRICE}
      notes={[stamp.usd, stamp.saves]}
      cta={{ label: bundleCta, href: `/checkout?product=${BUNDLE.slug}` }}
    />
  );
}

/** Os quatro mockups lado a lado, cada um girado de leve quando a seção entra (até 4°). */
export function Shelf({ className }: { className?: string }) {
  const tilts = [-3, 2, -1.5, 3.5];
  return (
    <ul aria-label={pricing.shelfLabel} className={cn('grid grid-cols-4 items-end gap-2 sm:gap-3', className)}>
      {EBOOKS.map((e, i) => (
        <li key={e.slug}>
          <Link href={`/ebooks/${e.slug}`} className="group block" aria-label={e.title}>
            <EbookMockup
              ebook={e}
              tilt={tilts[i]}
              className="transition-transform duration-(--motion-duration-base) group-hover:-translate-y-1"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/*
 * 4 m — preço (06): folha de desenho com régua de colunas A–L, a lista do que vem em todo ebook, os quatro mockups e
 * os dois carimbos empilhados (ebook e pacote).
 */
export function Pricing() {
  return (
    <Section id="bundle" meter={4} labelledBy="bundle-title" className="bg-bg" inner="py-10 md:py-16">
      <div className="border-2 border-line">
        <ol aria-hidden className="grid grid-cols-6 border-b-2 border-line md:grid-cols-12">
          {pricing.columns.map((c, i) => (
            <li
              key={c}
              className={cn(
                'relative py-1.5 text-center label',
                i >= 6 && 'max-md:hidden',
                i > 0 && 'border-l border-line',
              )}
            >
              {c}
            </li>
          ))}
        </ol>

        <div className="grid gap-10 p-5 md:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16 lg:p-10">
          <div>
            <Reveal>
              <Eyebrow>{pricing.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal as="h2" i={1} id="bundle-title" className="mt-4 display text-h2">
              <Lines lines={pricing.title} />
            </Reveal>
            <Reveal as="p" i={2} className="mt-5 max-w-[30rem] text-body-l text-text-soft-on-bg">
              {pricing.body}
            </Reveal>
            <Reveal i={3} className="mt-8 max-w-[24rem]">
              <h3 className="label text-highlight">{pricing.includedTitle}</h3>
              <ul className="mt-2">
                {pricing.included.map((t) => (
                  <li key={t} className="flex items-center gap-3 border-b border-line/30 py-2.5 text-body-m">
                    <CheckIcon className="size-4" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal i={4} className="mt-10 max-w-[30rem]">
              <Shelf />
              <p className="mt-4 label">{pricing.shelfCaption}</p>
            </Reveal>
          </div>

          <div className="flex flex-col gap-6">
            <Reveal>
              <FeaturedStamp headingLevel="h3" />
            </Reveal>
            <Reveal i={1}>
              <BundleStamp headingLevel="h3" />
              <p className="mt-3 text-body-s text-text-soft-on-bg">{pricing.bundleNote}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}

/** Feixe que bate no rebatedor e volta (06, reembolso): pontos acendem até o rebatedor, depois ele se desenha. */
function Bounce() {
  const draw = useDraw();
  const line = (x1: number, y1: number, x2: number, y2: number, offset: number) => {
    const n = Math.round(Math.hypot(x2 - x1, y2 - y1) / 13);
    return Array.from({ length: n + 1 }, (_, i) => (
      <motion.circle
        key={`${x1}-${i}`}
        cx={x1 + ((x2 - x1) * i) / n}
        cy={y1 + ((y2 - y1) * i) / n}
        r="2.6"
        variants={beamDotVariants}
        custom={offset + i}
      />
    ));
  };
  return (
    <motion.svg aria-hidden viewBox="0 0 300 220" fill="none" className="w-full max-w-[22rem]" {...draw}>
      <g className="fill-highlight">
        {line(4, 18, 246, 104, 0)}
        {line(246, 112, 30, 200, 22)}
      </g>
      <motion.path
        d="M224 18Q290 108 224 204"
        className="stroke-line"
        strokeWidth="2.5"
        strokeLinecap="round"
        variants={drawVariants}
        custom={4}
      />
    </motion.svg>
  );
}

/** Reembolso de 14 dias (06): "IF IT DOESN’T HELP, IT BOUNCES BACK." sobre azul-capa. */
export function Refund() {
  return (
    <Section meter={5} labelledBy="refund-title" className="bg-bg-deep">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:gap-16">
        <Bounce />
        <div>
          <Reveal>
            <Eyebrow>{refund.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="refund-title" className="mt-4 display text-h2">
            <Lines lines={refund.title} />
          </Reveal>
          <Reveal as="p" i={2} className="mt-6 max-w-[33rem] text-body-l">
            {refund.body}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/** 6 m — FAQ (06): acordeão, um aberto por vez. */
export function Faq() {
  return (
    <Section id="faq" meter={6} labelledBy="faq-title" className="bg-bg">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow>{faq.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="faq-title" className="mt-4 display text-h2">
            <Lines lines={faq.title} />
          </Reveal>
          <Reveal as="p" i={2} className="mt-5 max-w-[24rem] text-body-m text-text-soft-on-bg">
            {faq.note}
          </Reveal>
        </div>
        <Reveal>
          <FaqList items={faq.items} />
        </Reveal>
      </div>
    </Section>
  );
}
