import { motion } from 'motion/react';

import { sample } from '@/shared/content';
import { ButtonLink, Callout, cn, DownloadIcon, Eyebrow, Lines, Reveal, Section } from '@/shared/design-system';
import { drawVariants, dashVariants } from '@/shared/motion/tokens';
import { useDraw } from '@/shared/motion/useDraw';

/** Página 30: a planta do Rembrandt em traço cobalto, desenhada a partir do sujeito quando entra na tela. */
function PlanPage() {
  const draw = useDraw();
  const l = sample.left;
  return (
    <div className="flex flex-col bg-surface p-5 text-accent md:p-7">
      <p className="border-b-2 border-accent pb-2 font-mono text-[0.6875rem] uppercase md:text-[0.75rem]">{l.head}</p>
      <div className="relative mt-4 flex-1">
        <motion.svg
          aria-hidden
          viewBox="0 0 320 300"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-full"
          {...draw}
        >
          <motion.path d="M184 150a30 30 0 1 1-60 0a30 30 0 1 1 60 0" variants={drawVariants} custom={0} />
          <g transform="rotate(32 70 54)">
            <motion.path d="M30 28h80v52H30z" variants={drawVariants} custom={2} />
            <motion.path d="M30 28l80 52M110 28 30 80" variants={drawVariants} custom={3} />
          </g>
          <motion.path d="M96 92 128 124" strokeDasharray="3 6" variants={dashVariants} custom={1} />
          <motion.path d="M34 160Q36 120 64 92" strokeDasharray="2 6" variants={dashVariants} custom={3} />
          <motion.path d="M188 150h36" strokeDasharray="5 6" variants={dashVariants} custom={1} />
          <motion.path d="M238 110Q270 150 238 192" strokeWidth="2.5" variants={drawVariants} custom={2} />
          <motion.path d="M154 184v74" strokeDasharray="5 6" variants={dashVariants} custom={1} />
          <motion.path d="M154 252 140 278h28z" variants={drawVariants} custom={2} />
        </motion.svg>
        <p className="absolute top-[57%] left-0 font-mono text-[0.625rem] uppercase md:text-[0.6875rem]">{l.key}</p>
        <p className="absolute top-[64%] right-0 font-mono text-[0.625rem] uppercase md:text-[0.6875rem]">{l.fill}</p>
        <p className="absolute bottom-[3%] left-[52%] font-mono text-[0.625rem] uppercase md:text-[0.6875rem]">
          {l.camera}
        </p>
      </div>
      <p className="mt-3 font-mono text-[0.6875rem] text-text-soft">{l.page}</p>
    </div>
  );
}

/** Página 31: as configurações e a razão de cada luz, em tinta sobre branco. */
function TextPage() {
  const r = sample.right;
  return (
    <div className="on-light flex w-full flex-col border-l-4 border-surface-tint bg-surface p-5 text-ink md:p-7">
      <h3 className="display text-[1.625rem] leading-none">{r.title}</h3>
      <p className="mt-4 text-[0.875rem] leading-[1.55]">{r.p1}</p>
      <p className="mt-3 text-[0.8125rem] leading-[1.55] text-text-soft">{r.p2}</p>
      <dl className="mt-4 border-2 border-accent font-mono text-[0.6875rem] uppercase">
        {r.settings.map(([k, v], i) => (
          <div
            key={k}
            className={cn('grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 px-2.5 py-2', i > 0 && 'border-t border-border')}
          >
            <dt className="text-accent">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex items-center gap-4">
        <svg
          aria-hidden
          viewBox="0 0 90 110"
          className="w-16 shrink-0 text-accent"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M45 3a42 52 0 0 0 0 104z" className="fill-surface-tint" stroke="none" />
          <path d="M45 3a42 52 0 0 1 0 104z" className="fill-disabled" stroke="none" />
          <ellipse cx="45" cy="55" rx="42" ry="52" />
          <path d="M53 44h16L61 62z" className="fill-surface" />
        </svg>
        <p className="text-[0.8125rem] leading-[1.5]">{r.see}</p>
      </div>
      <p className="mt-auto pt-3 text-right font-mono text-[0.6875rem] text-text-soft">{r.page}</p>
    </div>
  );
}

/*
 * Amostra p. 30–31 (06): o spread como imprime, com chamadas A (a planta), B (configurações) e C (o porquê).
 * ≥ 1200: chamadas em volta do spread. Abaixo: descem para baixo. 390: só a página da planta e a chamada A.
 */
export function Sample() {
  const [a, b, c] = sample.callouts;
  return (
    <Section meter={3} labelledBy="sample-title" className="bg-bg-deep">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <Reveal>
            <Eyebrow>
              <span className="md:hidden">{sample.eyebrowMobile}</span>
              <span className="max-md:hidden">{sample.eyebrow}</span>
            </Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="sample-title" className="mt-4 display text-h2">
            <Lines lines={sample.title} />
          </Reveal>
        </div>
        <Reveal as="p" i={2} className="max-w-[28rem] self-end text-body-l text-text-soft-on-bg max-md:hidden">
          {sample.body}
        </Reveal>
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,16rem)] xl:gap-10">
        <Reveal>
          <figure aria-label={sample.spreadLabel} className="grid md:grid-cols-2">
            <PlanPage />
            <div className="flex max-md:hidden">
              <TextPage />
            </div>
          </figure>
        </Reveal>
        <ul className="grid gap-6 md:grid-cols-3 xl:grid-cols-1 xl:content-between xl:py-6">
          <Reveal as="li" i={0} className="xl:order-3">
            <Callout text={a!} />
          </Reveal>
          <Reveal as="li" i={1} className="max-md:sr-only xl:order-2">
            <Callout text={b!} />
          </Reveal>
          <Reveal as="li" i={2} className="max-md:sr-only xl:order-1">
            <Callout text={c!} />
          </Reveal>
        </ul>
      </div>

      <Reveal className="mt-10">
        <ButtonLink href={sample.file} download variant="outline">
          <DownloadIcon />
          {sample.cta}
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
