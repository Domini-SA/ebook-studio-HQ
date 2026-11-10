/*
 * Catálogo de lançamento (01, 09): quatro ebooks técnicos e o pacote dos quatro.
 * FICTÍCIO: títulos, páginas, versão, preço e capítulos são "valores de trabalho" do Figma (09, Conteúdo).
 * Preço: manter em sincronia com PRICES em server/checkout.mjs.
 */

/** Peças da planta vista de cima (07, Plan symbol). */
export type Symbol = 'subject' | 'softbox' | 'camera' | 'reflector' | 'strip' | 'hard';

export type Chapter = {
  title: string;
  why: string;
  /** Medida curta em mono, ex.: "1 LIGHT · 45°". */
  measure: string;
  page: number;
  symbols: Symbol[];
};

export type Ebook = {
  slug: string;
  title: string;
  /** Título da capa, quebrado em linhas como no 07 (Ebook mockup). */
  cover: string[];
  /** Rodapé da capa em mono. */
  coverNote: string;
  symbols: Symbol[];
  pages: number;
  version: string;
  topic: string;
  short: string;
  pitch: string;
  /** FICTÍCIO: US$29 por ebook (01). */
  price: number;
  chapters: Chapter[];
};

export const EBOOKS: Ebook[] = [
  {
    slug: 'lighting-diagram-book',
    title: 'The Lighting Diagram Book',
    cover: ['The', 'Lighting', 'Diagram', 'Book'],
    coverNote: '24 setups',
    symbols: ['softbox', 'subject', 'camera'],
    pages: 184,
    version: '1.2',
    topic: 'Lighting',
    short: '24 setups, one to three lights.',
    pitch: 'Every setup tells you why the light is there.',
    price: 29,
    chapters: [],
  },
  {
    slug: 'color-by-the-numbers',
    title: 'Color by the Numbers',
    cover: ['Color', 'by the', 'Numbers'],
    coverNote: '148 pp',
    symbols: ['hard', 'subject', 'camera'],
    pages: 148,
    version: '1.1',
    topic: 'Color',
    short: 'Read scopes for skin, sky and foliage.',
    pitch: 'Correct color by reading the scopes, not by guessing on a monitor.',
    price: 29,
    chapters: [
      {
        title: 'Skin on the vectorscope',
        why: 'Put every face on the skin line before you touch the look.',
        measure: 'VECTORSCOPE · 123°',
        page: 14,
        symbols: ['subject', 'camera'],
      },
      {
        title: 'Exposure by the waveform',
        why: 'Where faces, skies and shadows should sit, in IRE.',
        measure: 'WAVEFORM · 0–100',
        page: 38,
        symbols: ['hard', 'subject', 'camera'],
      },
      {
        title: 'Skies without banding',
        why: 'Pull a sky back without turning it cyan or steps of color.',
        measure: 'PARADE · RGB',
        page: 72,
        symbols: ['hard', 'camera'],
      },
      {
        title: 'Foliage that reads green',
        why: 'Separate leaves from skin when both sit in the same frame.',
        measure: 'HUE VS HUE · 2 KEYS',
        page: 104,
        symbols: ['subject', 'reflector', 'camera'],
      },
    ],
  },
  {
    slug: 'natural-light-field-notes',
    title: 'Natural Light Field Notes',
    cover: ['Natural', 'Light', 'Field', 'Notes'],
    coverNote: '132 pp',
    symbols: ['reflector', 'subject', 'camera'],
    pages: 132,
    version: '1.0',
    topic: 'Daylight',
    short: 'Window, shade and open sun, planned.',
    pitch: 'Read a window, a shadow and the sun the way you would read a light stand.',
    price: 29,
    chapters: [
      {
        title: 'One window, three distances',
        why: 'Move the subject, not the light: 1 m, 2 m and 3 m from the glass.',
        measure: '1 WINDOW · 1–3 M',
        page: 12,
        symbols: ['strip', 'subject', 'camera'],
      },
      {
        title: 'Open shade under a roof',
        why: 'Soft light with direction, even at noon.',
        measure: 'OPEN SHADE · 45°',
        page: 46,
        symbols: ['subject', 'reflector', 'camera'],
      },
      {
        title: 'Backlit sun, bounced fill',
        why: 'Keep the sun as a rim and lift the face one stop.',
        measure: 'SUN 135° · −1',
        page: 78,
        symbols: ['hard', 'subject', 'reflector', 'camera'],
      },
      {
        title: 'Planning the hour',
        why: 'Where the sun will be when you shoot, before you get there.',
        measure: 'AZIMUTH · ELEV.',
        page: 110,
        symbols: ['hard', 'subject'],
      },
    ],
  },
  {
    slug: 'clean-field-audio',
    title: 'Clean Field Audio',
    cover: ['Clean', 'Field', 'Audio'],
    coverNote: '116 pp',
    symbols: ['subject', 'strip', 'camera'],
    pages: 116,
    version: '1.0',
    topic: 'Audio',
    short: 'Lav, shotgun and room tone on location.',
    pitch: 'Sound that survives the edit, planned like a lighting setup.',
    price: 29,
    chapters: [
      {
        title: 'Lav on a shirt, no rustle',
        why: 'Where the capsule goes and how to tape it so cloth stays quiet.',
        measure: 'LAV · 20 CM',
        page: 10,
        symbols: ['subject', 'camera'],
      },
      {
        title: 'Shotgun above the frame line',
        why: 'Boom angle and distance for a mid shot in a small room.',
        measure: 'SHOTGUN · 45° · 0.6 M',
        page: 34,
        symbols: ['subject', 'strip', 'camera'],
      },
      {
        title: 'Gain staging for one operator',
        why: 'Peaks at −12 dB with headroom for a laugh or a shout.',
        measure: '−12 DBFS · 32-BIT',
        page: 62,
        symbols: ['subject', 'camera'],
      },
      {
        title: 'Room tone that cuts',
        why: '30 seconds that make every edit point invisible.',
        measure: 'ROOM TONE · 30 S',
        page: 90,
        symbols: ['subject', 'strip'],
      },
    ],
  },
];

export const FEATURED = EBOOKS[0]!;

/** FICTÍCIO: pacote dos quatro por US$79 (01, 04). */
export const BUNDLE = {
  slug: 'bundle',
  title: 'All four ebooks',
  price: 79,
  pages: EBOOKS.reduce((n, e) => n + e.pages, 0),
} as const;

export const bundleSaving = () => EBOOKS.reduce((n, e) => n + e.price, 0) - BUNDLE.price;

export const ebookBySlug = (slug: string | null | undefined) => EBOOKS.find((e) => e.slug === slug);

/** Produto do checkout (?product=): um ebook ou o pacote. Desconhecido → o título principal. */
export type Product = { slug: string; title: string; price: number; ebooks: Ebook[] };

export function productBySlug(slug: string | null | undefined): Product | undefined {
  if (slug === BUNDLE.slug) return { slug: BUNDLE.slug, title: BUNDLE.title, price: BUNDLE.price, ebooks: EBOOKS };
  const e = ebookBySlug(slug);
  return e && { slug: e.slug, title: e.title, price: e.price, ebooks: [e] };
}

export const usd = (n: number) => `$${n}`;
export const usdCents = (n: number) => `$${n.toFixed(2)}`;
