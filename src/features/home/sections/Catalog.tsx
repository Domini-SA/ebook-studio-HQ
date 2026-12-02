import { motion } from 'motion/react';
import { useState } from 'react';

import daylightImg from '@/assets/photos/daylight-window.jpg';
import facesImg from '@/assets/photos/faces-softbox.jpg';
import interviewsImg from '@/assets/photos/cinema-camera.jpg';
import productsImg from '@/assets/photos/product-watch.jpg';
import type { Symbol } from '@/shared/catalog';
import { ebooks } from '@/shared/content';
import { cn, Eyebrow, Lines, Reveal, Section, SetupRow, SymbolPaths } from '@/shared/design-system';
import { useDraw } from '@/shared/motion/useDraw';

type ZoneId = (typeof ebooks.zones)[number]['id'];

/** Foto de cada zona (CC0, ver src/assets/photos/CREDITS.md): o resultado que a planta da zona produz. */
const ZONE_PHOTO: Record<ZoneId, { src: string; width: number; height: number; position: string }> = {
  faces: { src: facesImg, width: 683, height: 1024, position: 'object-[50%_25%]' },
  products: { src: productsImg, width: 1024, height: 683, position: 'object-[45%_50%]' },
  daylight: { src: daylightImg, width: 1024, height: 683, position: 'object-[40%_50%]' },
  interviews: { src: interviewsImg, width: 1024, height: 683, position: 'object-[45%_45%]' },
};

/** Onde cada peça fica dentro de uma zona (caixa 220 × 160). Peças repetidas andam para a direita. */
const ZONE_SPOT: Record<Symbol, [number, number]> = {
  softbox: [52, 46],
  strip: [52, 40],
  hard: [46, 52],
  subject: [118, 84],
  reflector: [168, 80],
  camera: [118, 136],
};

function zoneLayout(symbols: readonly Symbol[]) {
  const seen = new Map<Symbol, number>();
  return symbols.map((name) => {
    const n = seen.get(name) ?? 0;
    seen.set(name, n + 1);
    const [x, y] = ZONE_SPOT[name];
    // Segunda faixa de luz fica do outro lado do sujeito (produto); sujeitos e câmeras repetidos lado a lado.
    return { name, x: name === 'strip' && n ? 184 : x + n * 58, y };
  });
}

function ZoneDrawing({ symbols }: { symbols: readonly Symbol[] }) {
  const draw = useDraw();
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 220 160"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      className="mt-2 w-full max-w-[17rem]"
      {...draw}
    >
      {zoneLayout(symbols).map((p, i) => (
        <SymbolPaths
          key={`${p.name}${i}`}
          name={p.name}
          x={p.x}
          y={p.y}
          size={30}
          order={p.name === 'subject' ? 0 : 2}
        />
      ))}
    </motion.svg>
  );
}

/*
 * Planta do livro (06): quatro zonas, uma por parte, com régua de 0 a 6 m em cima. Hover/foco/toque numa zona realça
 * a zona e os setups dela na lista ao lado; os outros recuam para 40%.
 */
function BookPlan({ zone, onZone }: { zone: ZoneId | null; onZone: (z: ZoneId | null) => void }) {
  return (
    <figure>
      <div aria-hidden className="relative mb-2 h-6">
        {[0, 1, 2, 3, 4, 5, 6].map((m) => (
          <span key={m} className="absolute bottom-0 flex items-end gap-1" style={{ left: `${(m / 6) * 100}%` }}>
            <span className="h-3 w-0.5 bg-line" />
            {m < 6 && <span className="mb-1 font-mono text-[0.6875rem] leading-none">{m} M</span>}
          </span>
        ))}
      </div>
      <ul aria-label={ebooks.planLabel} className="grid grid-cols-2 border-2 border-line">
        {ebooks.zones.map((z, i) => (
          <li
            key={z.id}
            className={cn('border-dotted border-line', i % 2 === 0 && 'border-r-[3px]', i < 2 && 'border-b-[3px]')}
          >
            <button
              type="button"
              aria-pressed={zone === z.id}
              aria-label={ebooks.zoneA11y(z.name, z.meta)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && onZone(z.id)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && onZone(null)}
              onFocus={() => onZone(z.id)}
              onBlur={() => onZone(null)}
              onClick={() => onZone(z.id)}
              className={cn(
                'block size-full p-3 text-left transition-colors duration-(--motion-duration-callout) md:p-4',
                zone === z.id && 'bg-bg-deep',
              )}
            >
              <img
                src={ZONE_PHOTO[z.id].src}
                alt={z.photoAlt}
                width={ZONE_PHOTO[z.id].width}
                height={ZONE_PHOTO[z.id].height}
                loading="lazy"
                decoding="async"
                className={cn('mb-3 aspect-[3/2] w-full object-cover', ZONE_PHOTO[z.id].position)}
              />
              <span className="block label text-highlight">{z.name}</span>
              <span className="block label">{z.meta}</span>
              <ZoneDrawing symbols={z.symbols} />
            </button>
          </li>
        ))}
      </ul>
      <figcaption className="mt-3 text-body-s text-text-soft-on-bg">{ebooks.planCaption}</figcaption>
    </figure>
  );
}

/** 2 m — Ebooks (06): planta do livro, alguns dos 24 setups e o que vem no download. */
export function Catalog() {
  const [zone, setZone] = useState<ZoneId | null>(null);
  const t = ebooks.table;

  return (
    <Section id="ebooks" meter={2} labelledBy="ebooks-title" className="border-t-2 border-line bg-bg">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <Reveal>
            <Eyebrow>{ebooks.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} className="mt-4 display text-h2" id="ebooks-title">
            <Lines lines={ebooks.title} />
          </Reveal>
        </div>
        <Reveal as="p" i={2} className="max-w-[28rem] self-end text-body-l lg:pt-8">
          <span className="md:hidden">{ebooks.bodyShort}</span>
          <span className="max-md:hidden">{ebooks.body}</span>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
        <Reveal>
          <BookPlan zone={zone} onZone={setZone} />
        </Reveal>
        <div>
          <Reveal as="p" className="label text-highlight">
            {ebooks.fewTitle}
          </Reveal>
          <ul className="mt-2 border-t border-line/40">
            {ebooks.setups.map((s, i) => (
              <Reveal as="li" key={s.title} i={i} className={cn(i > 2 && 'max-md:hidden')}>
                <SetupRow
                  title={s.title}
                  why={s.why}
                  measure={s.measure}
                  page={ebooks.pageLabel(s.page)}
                  symbols={s.symbols}
                  state={zone === null ? 'idle' : s.zone === zone ? 'active' : 'dimmed'}
                />
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <Reveal className="mt-14">
        <table className="w-full border-2 border-line text-left">
          <caption className="sr-only">{t.caption}</caption>
          <thead className="bg-bg-deep">
            <tr>
              {t.head.map((h, i) => (
                <th
                  key={h}
                  scope="col"
                  className={cn('px-3 py-2.5 label font-normal text-highlight md:px-4', i === 2 && 'max-sm:sr-only')}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map(([qty, item, detail]) => (
              <tr key={item} className="border-t border-line/40">
                <td className="w-16 px-3 py-3 align-top label text-highlight md:w-24 md:px-4">{qty}</td>
                <th scope="row" className="px-3 py-3 align-top font-semibold md:px-4">
                  {item}
                  <span className="mt-0.5 block text-body-s font-normal text-text-soft-on-bg sm:hidden">{detail}</span>
                </th>
                <td className="px-3 py-3 align-top max-sm:hidden md:px-4">{detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </Section>
  );
}
