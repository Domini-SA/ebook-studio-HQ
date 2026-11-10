import { useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';

import { FEATURED } from '@/shared/catalog';
import { hero, PRICE, stamp } from '@/shared/content';
import {
  Callout,
  calloutState,
  cn,
  container,
  Lines,
  PlanFigure,
  PriceStamp,
  type Piece,
} from '@/shared/design-system';

/** Carimbo do título principal (07, Price tag). O id serve à barra fixa do mobile. */
export function FeaturedStamp({
  id,
  ctaId,
  className,
  headingLevel,
}: {
  id?: string;
  ctaId?: string;
  className?: string;
  headingLevel?: 'h2' | 'h3';
}) {
  return (
    <PriceStamp
      id={id}
      headingLevel={headingLevel}
      ctaId={ctaId}
      className={className}
      title={FEATURED.title}
      cells={[
        [stamp.format, stamp.formatValue],
        [stamp.pages, String(FEATURED.pages)],
        [stamp.version, `v${FEATURED.version}`],
      ]}
      meta={stamp.meta(FEATURED.pages, FEATURED.version)}
      price={PRICE}
      notes={[stamp.usd, stamp.card]}
      side={{ lines: stamp.bundleLink, href: '/#bundle' }}
      cta={{ label: stamp.cta(FEATURED.price), href: `/checkout?product=${FEATURED.slug}` }}
    />
  );
}

/*
 * Herói (06): "LIGHT IT LIKE THE DIAGRAM SAYS." sobre a planta, chamadas A/B/C, mockup e carimbo de preço.
 * ≥ 1200: chamadas em volta da planta e carimbo embaixo à direita. 768–1199: chamadas descem para baixo da planta,
 * carimbo abaixo. 390: uma planta, chamada A e carimbo compacto (B e C seguem no DOM para leitor de tela).
 * O título é o LCP: texto HTML, sem animação de entrada. Rolando, o mockup gira até 4°, como se a luz mudasse.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<Piece | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 0.8], [0, -4]);

  const callout = (i: number, className?: string) => {
    const text = hero.callouts[i]!;
    return (
      <li className={className}>
        <Callout
          text={text}
          state={calloutState(text.tag, active)}
          onActive={(on) => setActive(on ? text.tag : null)}
        />
      </li>
    );
  };

  return (
    <section ref={ref} id="top" data-meter={0} aria-labelledby="hero-title" className="overflow-hidden bg-bg plan-grid">
      <div className={cn(container, 'pt-6 pb-12 md:pt-8 md:pb-16')}>
        <h1 id="hero-title" className="display text-hero">
          <Lines lines={hero.title} />
        </h1>

        {/*
         * ≥ 1200 a lista vira "contents": A e B ocupam a coluna da esquerda, C a da direita, acima do carimbo.
         */}
        <div className="mt-6 grid gap-8 md:mt-8 xl:mt-4 xl:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_minmax(0,23.5rem)] xl:grid-rows-[auto_1fr] xl:gap-x-6 xl:gap-y-10 2xl:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,24rem)]">
          <PlanFigure
            ebook={FEATURED}
            active={active}
            onPiece={setActive}
            rotate={rotate}
            className="mx-auto max-w-[44rem] xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:max-w-none xl:self-center"
          />

          {/* Mobile: carimbo antes da chamada A, para o CTA caber na primeira dobra de 844 px. */}
          <ul aria-label={hero.calloutsLabel} className="grid gap-6 max-md:order-last md:grid-cols-3 xl:contents">
            {callout(0, 'xl:col-start-1 xl:row-start-1 xl:pt-10')}
            {callout(1, 'max-md:sr-only xl:col-start-1 xl:row-start-2 xl:self-end xl:pb-6')}
            {callout(2, 'max-md:sr-only xl:col-start-3 xl:row-start-1 xl:pt-10')}
          </ul>

          <FeaturedStamp
            id="hero-stamp"
            ctaId="hero-cta"
            className="w-full md:ml-auto md:max-w-[26rem] xl:col-start-3 xl:row-start-2 xl:max-w-none xl:self-end"
          />
        </div>
      </div>
    </section>
  );
}
