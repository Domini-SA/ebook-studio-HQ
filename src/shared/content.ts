/*
 * Todo o texto do site (en-US). Valores marcados FICTÍCIO substituem os itens PROPOSTO / "valores de trabalho" do
 * Figma (01, 09). Catálogo, páginas e preço por ebook: src/shared/catalog.ts.
 */
import { BUNDLE, bundleSaving, EBOOKS, FEATURED, usd, usdCents, type Symbol } from './catalog';

export const BRAND = 'Ebook Studio';
export const DOMAIN = 'ebookstudiohq.com';
export const TAGLINE = 'Technical ebooks on light, color and sound for photo and video creators.';
/** FICTÍCIO: preço por ebook e do pacote (01, 09). Fonte única em catalog.ts. */
export const PRICE = usd(FEATURED.price);
export const BUNDLE_PRICE = usd(BUNDLE.price);
/** FICTÍCIO: reembolso de 14 dias, sem perguntas (09). */
export const REFUND_DAYS = 14;
/** FICTÍCIO: e-mail de suporte (06, rodapé e /access). */
export const CONTACT = `support@${DOMAIN}`;
/** FICTÍCIO: e-mail das telas de demonstração (o mesmo do 06). */
export const DEMO_EMAIL = 'maya@studio.co';
/** FICTÍCIO: data da versão atual dos arquivos (06, Biblioteca). */
export const FILES_UPDATED = '2026-11-02';

export const ctaLabel = `Get the ebook — ${PRICE}`;
export const bundleCta = `Get all four — ${BUNDLE_PRICE}`;

/** Nome de cada peça da planta (07, legenda do rodapé). */
export const SYMBOL_NAMES: Record<Symbol, string> = {
  subject: 'Subject',
  softbox: 'Softbox',
  camera: 'Camera',
  reflector: 'Reflector',
  strip: 'Strip light',
  hard: 'Hard light',
};

/*
 * Régua (07, Nav): é a navegação. 2 m Ebooks, 4 m Bundle, 6 m FAQ; os outros metros são só marcação.
 * A distância em metros é aria-hidden; os links têm nome próprio.
 */
export const nav = {
  skip: 'Skip to content',
  brand: 'Ebook Studio',
  marks: [
    { m: 0 },
    { m: 1 },
    { m: 2, label: 'Ebooks', href: '/#ebooks' },
    { m: 3 },
    { m: 4, label: 'Bundle', href: '/#bundle' },
    { m: 5 },
    { m: 6, label: 'FAQ', href: '/#faq' },
  ],
  menuItems: [
    { m: 0, label: 'Top', href: '/' },
    { m: 2, label: 'Ebooks', href: '/#ebooks' },
    { m: 4, label: 'Bundle', href: '/#bundle' },
    { m: 6, label: 'FAQ', href: '/#faq' },
  ],
  library: { href: '/access', label: 'Library' },
  libraryLine: 'Already bought? Open your library',
  meters: (m: number) => `${m} m`,
  menu: 'Menu',
  close: 'Close menu',
};

/** Carimbo técnico (07, Price tag): a etiqueta de compra. */
export const stamp = {
  format: 'Format',
  formatValue: 'PDF + EPUB',
  pages: 'Pages',
  version: 'Version',
  ebooks: 'Ebooks',
  usd: 'USD, one payment',
  card: 'Card via 2thx',
  bundleLink: [`Bundle of 4`, `for ${BUNDLE_PRICE}`],
  saves: `Saves ${usd(bundleSaving())} on four`,
  meta: (pages: number, version: string) => `PDF + EPUB · ${pages} pp · v${version}`,
  cta: (price: number) => `Get the ebook — ${usd(price)}`,
};

export type CalloutText = { tag: 'A' | 'B' | 'C'; name: string; body: string };

export const hero = {
  title: ['Light it like', 'the diagram says.'],
  callouts: [
    { tag: 'A', name: 'Softbox, 45° camera left', body: 'Wraps the face and keeps the shadow soft.' },
    { tag: 'B', name: 'Camera, 85 mm, 2.4 m', body: 'Long lens. Nothing in the face gets stretched.' },
    { tag: 'C', name: 'Reflector, fill −1 stop', body: 'Lifts the shadow side without adding a second light.' },
  ] satisfies CalloutText[],
  calloutsLabel: 'What each piece of the plan does',
  planAlt:
    'Top-down lighting plan: a softbox at 45° camera left lights the subject, a camera with an 85 mm lens sits 2.4 m away and a reflector fills the shadow side. The Lighting Diagram Book sits where the subject stands.',
};

export const ebooks = {
  eyebrow: '2 m — Ebooks',
  title: ['24 setups.', 'One plan each.'],
  body: 'The Lighting Diagram Book walks through 24 setups for faces, products, daylight and interviews. Each one is a top-down plan with distances, angles and settings, and one short paragraph on why every light is where it is.',
  bodyShort:
    '24 setups for faces, products, daylight and interviews. Each is a top-down plan with distances, angles and settings, and why every light is there.',
  zones: [
    {
      id: 'faces',
      name: 'Faces',
      meta: '8 setups · p. 12',
      symbols: ['softbox', 'subject', 'reflector', 'camera'],
      photoAlt: 'A square softbox on a light stand, lit against a dark grey studio wall.',
    },
    {
      id: 'products',
      name: 'Products',
      meta: '6 setups · p. 62',
      symbols: ['strip', 'subject', 'strip', 'camera'],
      photoAlt: 'A wristwatch held in an open hand, a thin edge of light on its steel case against a black background.',
    },
    {
      id: 'daylight',
      name: 'Daylight',
      meta: '5 setups · p. 102',
      symbols: ['hard', 'subject', 'reflector', 'camera'],
      photoAlt: 'Late sun through an open window throws leaf shadows across a dim wall.',
    },
    {
      id: 'interviews',
      name: 'Interviews',
      meta: '5 setups · p. 136',
      symbols: ['softbox', 'subject', 'subject', 'camera', 'camera'],
      photoAlt: 'A cinema camera with a matte box on a tripod, ready for an interview.',
    },
  ] as const,
  zoneA11y: (name: string, meta: string) => `${name}: ${meta}. Show its setups in the list.`,
  planCaption: 'Plan of the book: four zones, one per part. Hover a zone to see its setups.',
  planLabel: 'Plan of the book',
  fewTitle: 'A few of the 24',
  setups: [
    {
      zone: 'faces',
      title: 'Clamshell, one softbox',
      why: 'Even light for faces on a tight budget.',
      measure: '1 light · 45°',
      page: 22,
      symbols: ['softbox', 'subject', 'camera'],
    },
    {
      zone: 'faces',
      title: 'Rembrandt with a fill card',
      why: 'Shape on one side, detail kept on the other.',
      measure: '2 lights · 45° / −1',
      page: 30,
      symbols: ['softbox', 'subject', 'reflector', 'camera'],
    },
    {
      zone: 'products',
      title: 'Product on black, three lights',
      why: 'Edges that separate a dark product from a dark set.',
      measure: '3 lights · 90° ×2',
      page: 78,
      symbols: ['softbox', 'strip', 'subject', 'hard', 'camera'],
    },
    {
      zone: 'daylight',
      title: 'Window light, sheer at 1 m',
      why: 'Soft daylight that keeps its direction.',
      measure: '1 window · 60°',
      page: 104,
      symbols: ['softbox', 'subject', 'camera'],
    },
    {
      zone: 'interviews',
      title: 'Two-camera interview',
      why: 'One key that works for both angles.',
      measure: '2 lights · 30°',
      page: 140,
      symbols: ['softbox', 'subject', 'reflector', 'camera'],
    },
    {
      zone: 'interviews',
      title: 'Talking head with a rim',
      why: 'Hair and shoulders lift off a dark wall.',
      measure: '3 lights · 135°',
      page: 152,
      symbols: ['softbox', 'strip', 'subject', 'hard', 'camera'],
    },
  ] satisfies { zone: string; title: string; why: string; measure: string; page: number; symbols: Symbol[] }[],
  pageLabel: (n: number) => `p. ${n}`,
  table: {
    caption: 'In the download',
    head: ['Qty', 'In the download', 'Detail'],
    rows: [
      ['1', 'Ebook, PDF', '184 pages, print-ready, A4 and US Letter'],
      ['1', 'Ebook, EPUB', 'Reflows on phone and tablet; same 24 plans'],
      ['24', 'Plan sheets', 'One page per setup, to print and tape to the light stand'],
      ['1', 'Settings table', 'Distance, angle, power and lens for every setup on one sheet'],
      ['Free', 'Updates', 'Fixes and new notes to this edition, same library link'],
    ],
  },
};

export const sample = {
  eyebrow: 'Sample · pages 30–31',
  eyebrowMobile: 'Sample · page 30',
  title: ['Read a full setup', 'before you buy.'],
  body: 'This is one spread from the book, as it prints. Left page: the plan. Right page: the settings and the reason for every light.',
  left: {
    head: 'Setup · Rembrandt with a fill card',
    key: 'Key  1.2 m · 45°',
    fill: 'Fill card  0.8 m',
    camera: 'Camera  85 mm · 2.4 m',
    page: '30',
  },
  right: {
    title: 'Rembrandt with a fill card',
    p1: 'Why the key sits at 45°: it lights the near cheek fully and leaves a small triangle of light under the far eye. Move it further round and the triangle closes; bring it toward the camera and the face goes flat.',
    p2: 'Why a card and not a second light: the card returns about one stop less than the key, so the shadow side keeps its shape and still shows detail.',
    settings: [
      ['Key', 'Softbox 60 × 90 cm · 1.2 m · 45° · 1/2 power'],
      ['Fill', 'White card · 0.8 m · −1 stop'],
      ['Camera', '85 mm · 2.4 m · f/4 · 1/160 · ISO 100'],
      ['Video', 'Same plan; key at 3200 K, 24 fps · 1/50'],
    ],
    see: 'What you should see: a lit triangle under the far eye, no wider than the eye itself.',
    page: '31',
  },
  callouts: [
    { tag: 'A', name: 'The plan, top-down', body: 'Every light, the subject and the camera, drawn to scale.' },
    { tag: 'B', name: 'Settings you can copy', body: 'Distance, angle, power and lens in one table.' },
    { tag: 'C', name: 'Why it is there', body: 'One paragraph per light. The part tutorials skip.' },
  ] satisfies CalloutText[],
  spreadLabel: 'Sample spread, pages 30 and 31 of The Lighting Diagram Book',
  cta: 'Download the 6-page sample',
  /** FICTÍCIO: amostra-modelo gerada por scripts/make-sample.py até existir o PDF real. */
  file: '/samples/lighting-diagram-book-sample.pdf',
};

export const who = {
  eyebrow: 'Field of view · 85 mm',
  title: 'Who it’s for',
  you: 'You',
  photoAlt:
    'A photo studio seen from the camera position: two octagonal softboxes on stands aimed at a white backdrop, a large overhead light and a bag of gear on the floor.',
  photoCaption: 'The set, seen from where you stand.',
  inTitle: 'In frame — for you if',
  in: [
    'You light faces, products or interviews with one to three lights.',
    'You follow tutorials but get stuck when the room is different.',
    'You want the reason behind each light, not a preset.',
    'You shoot photo or video. Every setup has notes for both.',
  ],
  outTitle: 'Out of frame — not for you if',
  out: [
    'You want reviews of specific cameras or lights. The book names light types, never brands.',
    'You light large sets with a crew and a gaffer.',
  ],
};

export const pricing = {
  eyebrow: '4 m — Bundle',
  title: ['One price.', 'Yours to keep.'],
  body: 'One payment in USD, by card through 2thx. No subscription, no account to create.',
  includedTitle: 'Included in every ebook',
  included: [
    'PDF + EPUB, no DRM',
    '24 printable plan sheets',
    'Settings table for every setup',
    'Free updates to this edition',
    'Library access with the email you pay with',
    `${REFUND_DAYS}-day refund, no questions`,
  ],
  shelfCaption: 'All four: lighting · color · daylight · audio',
  shelfLabel: 'The four ebooks',
  bundleNote: `Bundle: ${EBOOKS.map((e) => e.title)
    .join(', ')
    .replace(/, (?=[^,]*$)/, ' and ')}. ${BUNDLE.pages} pages in all.`,
  columns: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'],
};

export const refund = {
  eyebrow: `Refund · ${REFUND_DAYS} days`,
  title: ['If it doesn’t help,', 'it bounces back.'],
  body: `Email ${CONTACT} within ${REFUND_DAYS} days of your purchase and we refund the full price, ${PRICE} or ${BUNDLE_PRICE}, to the same card through 2thx. No form and no questions. Your files stay with you; we just ask that you delete them.`,
};

export const faq = {
  eyebrow: '6 m — FAQ',
  title: ['Questions', 'before the', 'shoot.'],
  note: `Something else? Write to ${CONTACT}. A person answers within two working days.`,
  items: [
    {
      q: 'What do I get, exactly?',
      a: 'One PDF and one EPUB of The Lighting Diagram Book: 184 pages, 24 setups, each with the top-down plan, the settings and the reason for every light. Plus 24 printable plan sheets and free updates to this edition.',
    },
    {
      q: 'Do I need specific gear?',
      a: 'No. Every setup names a light type (softbox, reflector, strip light, window) and a size, never a brand. Most setups work with one to three lights; the cheapest version is noted when there is one.',
    },
    {
      q: 'Does it cover video?',
      a: 'Yes. Every setup has a video line with color temperature, frame rate and shutter, and the interview chapter is written for two cameras.',
    },
    {
      q: 'How do I download it?',
      a: 'Right after you pay, /thanks opens your library, and the same link goes to the email you paid with. Download the PDF and EPUB as many times as you need.',
    },
    {
      q: 'What if it is not for me?',
      a: `Email ${CONTACT} within ${REFUND_DAYS} days and we refund the full price to the same card. No form, no questions.`,
    },
    {
      q: 'Can I buy the other three ebooks?',
      a: `Yes, at ${PRICE} each: Color by the Numbers, Natural Light Field Notes and Clean Field Audio. Or all four for ${BUNDLE_PRICE}, which saves ${usd(bundleSaving())}.`,
    },
  ],
};

export const footer = {
  legendTitle: 'How to read the plan',
  legendOrder: ['subject', 'softbox', 'camera', 'reflector', 'strip', 'hard'] satisfies Symbol[],
  links: [
    { href: '/#ebooks', label: 'Ebooks' },
    { href: '/bundle', label: 'Bundle' },
    { href: '/#faq', label: 'FAQ' },
    { href: '/access', label: 'Your library' },
    { href: '/refunds', label: 'Refund policy' },
    { href: '/terms', label: 'Terms' },
    { href: '/privacy', label: 'Privacy' },
  ],
  copyright: '© 2026 Ebook Studio · Prices in USD · Card payments processed by 2thx',
  refund: `${REFUND_DAYS}-day refund, no questions`,
};

export const stickyBar = { meta: `Bundle of 4 · ${BUNDLE_PRICE}`, cta: 'Get the ebook' };

/** Página de cada ebook (sitemap 04: /ebooks/<slug>) e do pacote (/bundle). */
export const product = {
  eyebrow: (topic: string, pages: number, version: string) => `Ebook · ${topic} · ${pages} pp · v${version}`,
  chaptersTitle: 'A few of the chapters',
  includedTitle: 'In the download',
  included: (pages: number) => [
    `PDF, ${pages} pages, A4 and US Letter`,
    'EPUB that reflows on phone and tablet',
    'Printable worksheet for every chapter',
    'Free updates to this edition',
  ],
  bundleTitle: 'Or get all four',
  bundleBody: `Every ebook in the studio for ${BUNDLE_PRICE} instead of ${usd(EBOOKS.reduce((n, e) => n + e.price, 0))}.`,
  otherTitle: 'More from the studio',
  see: 'See the ebook',
  back: 'All ebooks',
  pages: (n: number) => `· ${n} pp`,
  page: (n: number) => `p. ${n}`,
};

export const bundlePage = {
  eyebrow: '4 m — Bundle',
  title: ['All four.', 'One payment.'],
  body: `${EBOOKS.length} ebooks, ${BUNDLE.pages} pages, one library. Light, color, daylight and sound, each one written as a plan you can repeat on set.`,
  listTitle: 'What is in the bundle',
};

export const checkout = {
  back: 'Back to Ebook Studio',
  title: 'Pay with card',
  body: 'Next you type your card on the secure 2thx page. Your receipt and library link go to the email you enter there.',
  steps: [
    'Pay on the 2thx card page',
    'Come back to your order confirmation',
    'Download PDF and EPUB from your library',
  ],
  stepsTitle: 'What happens next',
  meta: (pages: number, extra: string) => `PDF + EPUB · ${pages} pages · ${extra}`,
  setups: '24 setups',
  bundleExtra: `${EBOOKS.length} ebooks`,
  subtotal: 'Subtotal',
  tax: 'Tax',
  total: 'Total due today',
  totalValue: (price: number) => `USD ${usdCents(price)}`,
  zero: usdCents(0),
  oneTime: `One payment. No subscription. ${REFUND_DAYS}-day refund.`,
  summaryToggle: (title: string, price: number) => `Order: ${title} · ${usdCents(price)}`,
  pay: (price: number) => `Pay ${usdCents(price)}`,
  retry: (price: number) => `Try again — ${usdCents(price)}`,
  processing: 'Processing…',
  processingNote: 'Opening the secure 2thx card page. Don’t close this tab.',
  declined: {
    title: 'Your card was declined. No charge was made.',
    body: 'Try another card or call your bank.',
  },
  network: {
    title: 'We could not reach the payment server. You have not been charged.',
    body: 'Check your connection and try again.',
  },
  checkLibrary: 'Paid already? Check your library first',
  secure: 'Payments processed by 2thx',
  legal: [
    { href: '/terms', label: 'Terms' },
    { href: '/privacy', label: 'Privacy' },
  ],
};

export const thanks = {
  eyebrow: (price: number) => `Paid · USD ${usdCents(price)}`,
  title: ['The light is on.', 'Your files are ready.'],
  body: 'We sent the receipt and your library link to the email you paid with. The link works on any device; open it whenever you need the files again.',
  library: 'Open my library',
  note: `No email in five minutes? Check spam, or open the library with your purchase email at ${DOMAIN}/access.`,
  order: (ref: string) => `Order ${ref}`,
  rows: (item: string, files: string, paid: string, refundUntil: string) => [
    { key: 'Item', value: item },
    { key: 'Files', value: files },
    { key: 'Paid', value: paid },
    { key: 'Refund', value: `Until ${refundUntil}` },
  ],
  filesOne: 'PDF + EPUB + extras',
  filesBundle: '4 × PDF + EPUB',
  paidValue: (price: number) => `USD ${usdCents(price)} · card`,
  none: {
    eyebrow: 'No order found',
    title: ['No order', 'on this plan.'],
    body: 'This page confirms a purchase, and we couldn’t find one in this link. If you paid, the library has your files; it opens with the email you used at checkout.',
    library: 'Open my library',
    home: 'Back to the ebooks',
  },
};

export type LibraryFile = { id: string; name: string; size: string };

export const filesFor = (slug: string, title: string): LibraryFile[] =>
  slug === FEATURED.slug
    ? [
        { id: 'pdf', name: `${title}.pdf`, size: '38 MB' },
        { id: 'epub', name: `${title}.epub`, size: '21 MB' },
        { id: 'sheets', name: 'Plan sheets, 24 pages.pdf', size: '12 MB' },
        { id: 'table', name: 'Settings table.pdf', size: '1 MB' },
      ]
    : [
        { id: 'pdf', name: `${title}.pdf`, size: '31 MB' },
        { id: 'epub', name: `${title}.epub`, size: '17 MB' },
        { id: 'sheets', name: 'Worksheets.pdf', size: '6 MB' },
      ];

export const access = {
  signIn: {
    eyebrow: 'Library access',
    title: ['Open your', 'library.'],
    body: 'Enter the email you used at checkout. We send a one-time link that works for 30 minutes. No password.',
    label: 'Purchase email',
    placeholder: 'you@example.com',
    hint: 'The same address as on your receipt.',
    error: 'Enter a full email, like name@domain.com.',
    submit: 'Send my link',
    sending: 'Sending…',
    lost: `Lost access to that email? Write to ${CONTACT} with your order number.`,
    tag: 'One key, one email',
  },
  sent: {
    eyebrow: 'Check your inbox',
    title: ['Link sent.'],
    body: (email: string) =>
      `If ${email} bought from us, a sign-in link is on its way. It works for 30 minutes, on this device or any other.`,
    demo: 'Open the demo library',
    other: 'Use another email',
  },
  expired: {
    eyebrow: 'Link expired',
    title: ['This link', 'went dark.'],
    body: 'Sign-in links work for 30 minutes. Ask for a new one; it takes a few seconds.',
    cta: 'Send a new link',
  },
  pending: {
    eyebrow: 'Payment confirming',
    title: ['Almost lit.'],
    body: '2thx is confirming your payment. Your library opens here as soon as it clears, usually in under a minute.',
    checking: 'Checking every 5 seconds…',
  },
  library: {
    eyebrow: (email: string) => `Your library · ${email}`,
    title: (n: number) => `${n} ${n === 1 ? 'ebook' : 'ebooks'}, ready to download.`,
    almost: (n: number) => `${n} ${n === 1 ? 'ebook' : 'ebooks'}, almost ready.`,
    preparingNote:
      'We are preparing your files: each copy is stamped with your email. It takes under a minute and this page updates itself.',
    versionLine: (version: string, email: string) => `v${version} · updated ${FILES_UPDATED} · stamped for ${email}`,
    download: 'Download',
    downloadA11y: (name: string) => `Download ${name}`,
    starting: 'Starting…',
    done: 'Downloaded',
    retry: 'Try again',
    preparing: 'Preparing…',
    preparingMeta: 'Preparing…',
    failNote: `That file didn’t start. Try again, or write to ${CONTACT} and we’ll send it directly.`,
    moreTitle: 'More from the studio',
    see: 'See the ebook',
    bundleLine: `All four in the bundle: ${BUNDLE_PRICE}.`,
    signOut: 'Sign out',
  },
};

export const notFound = {
  eyebrow: '404 m',
  title: 'Off the plan.',
  body: 'This page is not on the plan. The ruler above still works, or pick one of these.',
  home: 'Back to the home page',
  library: 'Open my library',
  tag: 'No subject at this address',
  nearest: (route: string) => ['Did you mean', route, '?'] as const,
  routes: {
    '/': 'Home',
    '/bundle': 'Bundle',
    '/access': 'Your library',
    '/checkout': 'Checkout',
    ...Object.fromEntries(EBOOKS.map((e) => [`/ebooks/${e.slug}`, e.title])),
  } as Record<string, string>,
};

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

/** FICTÍCIO: textos legais com tom final, a revisar com o jurídico antes de publicar (09). */
const UPDATED = 'Last updated 9 November 2026';

export const legal: Record<string, LegalDoc> = {
  '/refunds': {
    eyebrow: 'Refund policy',
    title: `${REFUND_DAYS}-day refund, no questions`,
    updated: UPDATED,
    sections: [
      {
        h: 'How it works',
        p: `Write to ${CONTACT} within ${REFUND_DAYS} days of buying, from the email you used at checkout, with your order number (it starts with ES-). No form, and no need to explain.`,
      },
      {
        h: 'What happens next',
        p: `We refund the full price, ${PRICE} for one ebook or ${BUNDLE_PRICE} for the bundle, to the same card through 2thx. Banks usually show it within 5 to 10 business days.`,
      },
      {
        h: 'Your files',
        p: 'You keep access until the refund goes through. After that we close the library link and ask that you delete the copies you downloaded.',
      },
    ],
  },
  '/terms': {
    eyebrow: 'Terms',
    title: 'Terms of sale and use',
    updated: UPDATED,
    sections: [
      {
        h: 'What you are buying',
        p: `A digital ebook in PDF and EPUB, with its extras (plan sheets, settings table or worksheets), for a one-time ${PRICE} (USD) per ebook or ${BUNDLE_PRICE} for all four, with free updates to the edition you bought.`,
      },
      {
        h: 'Personal license',
        p: 'Each copy is stamped with the email you paid with. Print it, use it on set and keep it on every device you own; please don’t resell it or share the files publicly.',
      },
      {
        h: 'Payment',
        p: 'Payments are processed by 2thx in US dollars, by card only. We never receive or store your card number.',
      },
      {
        h: 'Results',
        p: 'The setups describe what we measured on our own shoots. Light, rooms and gear vary; the ebooks teach a method and make no promise of a specific result.',
      },
      { h: 'Contact', p: `Questions about an order: ${CONTACT}.` },
    ],
  },
  '/privacy': {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    updated: UPDATED,
    sections: [
      {
        h: 'What we collect',
        p: 'Your email and your order, to deliver the files, send the receipt and tell you when a new version is out. Card details stay with our payment processor, 2thx.',
      },
      {
        h: 'Cookies and analytics',
        p: 'We count page views and purchases without cookies and without third-party pixels. The only thing stored in your browser is the sign-in to your library.',
      },
      { h: 'Your choices', p: `Ask for a copy of your data, or for it to be deleted, at ${CONTACT}.` },
    ],
  },
};
