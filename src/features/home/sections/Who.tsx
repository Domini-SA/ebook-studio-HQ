import { motion, useReducedMotion } from 'motion/react';

import studioImg from '@/assets/photos/studio-softboxes.jpg';
import { who } from '@/shared/content';
import { CheckIcon, CloseIcon, container, Eyebrow, Reveal, SymbolIcon } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Cone do campo de visão. O SVG estica com a seção (preserveAspectRatio="none" + traço que não escala), então ele
 * abre com clip-path a partir da câmera, nunca com pathLength (o traço pararia no meio).
 */
function Cone({ vertical }: { vertical: boolean }) {
  const reduce = useReducedMotion();
  const from = vertical ? 'inset(0 0 100% 0)' : 'inset(0 100% 0 0)';
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 size-full text-accent"
      initial={reduce ? false : { clipPath: from }}
      whileInView={{ clipPath: 'inset(0 0 0 0)' }}
      viewport={{ once: true, margin: '0px 0px -20% 0px' }}
      transition={{ duration: duration.draw, ease: easing.draw }}
    >
      <path d={vertical ? 'M50 0 0 100h100z' : 'M0 50 100 0v100z'} className="fill-surface-tint" />
      <path
        d={vertical ? 'M50 0 0 100M50 0l50 100' : 'M0 50 100 0M0 50l100 50'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="8 7"
        vectorEffect="non-scaling-stroke"
      />
    </motion.svg>
  );
}

/** Para quem é (06): o campo de visão de uma 85 mm. Dentro do quadro, para você; fora do quadro, não. */
export function Who() {
  return (
    <section data-meter={3} aria-labelledby="who-title" className="on-light overflow-hidden bg-surface text-ink">
      <div className={`${container} py-16 md:py-24`}>
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-12">
          <div>
            <Reveal>
              <Eyebrow tone="accent">{who.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal as="h2" i={1} id="who-title" className="mt-4 display text-h2">
              {who.title}
            </Reveal>
          </div>
          <Reveal i={2} className="self-end md:pt-6">
            <h3 className="label text-text-soft">{who.outTitle}</h3>
            <p className="mt-2 flex gap-2.5 text-body-m text-text-soft">
              <CloseIcon className="mt-1 size-4 shrink-0" />
              {who.out[0]}
            </p>
          </Reveal>
        </div>

        {/* O set visto da câmera (foto CC0, ver src/assets/photos/CREDITS.md). */}
        <Reveal as="figure" className="mt-10 md:mt-14">
          <img
            src={studioImg}
            alt={who.photoAlt}
            width={1024}
            height={576}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover object-[50%_45%] sm:aspect-[16/9] lg:aspect-[21/9]"
          />
          <figcaption className="mt-3 label text-text-soft">{who.photoCaption}</figcaption>
        </Reveal>

        {/* Campo de visão: câmera à esquerda (desktop) ou em cima (mobile) */}
        <div className="relative mt-10 md:mt-14 md:grid md:min-h-[24rem] md:grid-cols-[6rem_minmax(0,1fr)] lg:grid-cols-[9rem_minmax(0,1fr)]">
          <div className="relative z-10 flex flex-col items-center gap-2 text-accent md:justify-center">
            <SymbolIcon name="camera" className="size-14 max-md:rotate-90" />
            <span className="label">{who.you}</span>
          </div>

          <div className="relative mt-2 md:mt-0">
            <div className="absolute inset-0 md:hidden">
              <Cone vertical />
            </div>
            <div className="absolute inset-0 max-md:hidden">
              <Cone vertical={false} />
            </div>
            <div className="relative px-10 pt-16 pb-12 md:ml-[38%] md:px-0 md:py-16">
              <Reveal as="p" className="label text-accent">
                {who.inTitle}
              </Reveal>
              <ul className="mt-4 grid gap-5 md:grid-cols-2 md:gap-x-10 md:gap-y-7">
                {who.in.map((t, i) => (
                  <Reveal as="li" i={i + 1} key={t} className="flex gap-2.5 text-body-m">
                    <CheckIcon className="mt-1 size-4 shrink-0 text-accent" />
                    {t}
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Reveal className="mt-8 md:ml-[calc(6rem+12%)] lg:ml-[calc(9rem+10%)]">
          <h3 className="label text-text-soft">{who.outTitle}</h3>
          <p className="mt-2 flex gap-2.5 text-body-m text-text-soft">
            <CloseIcon className="mt-1 size-4 shrink-0" />
            {who.out[1]}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
