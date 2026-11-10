import { EBOOKS, type Ebook, usd } from '@/shared/catalog';
import { bundlePage, product, stamp } from '@/shared/content';
import {
  ArrowLink,
  CheckIcon,
  cn,
  container,
  EbookMockup,
  Eyebrow,
  Lines,
  PlanFigure,
  PriceStamp,
  Reveal,
  Section,
  SetupRow,
} from '@/shared/design-system';
import { Link } from '@/shared/router';

import { BundleStamp, Shelf } from '../home/sections/Offer';

/** Os outros títulos do estúdio, em mockup pequeno com link. */
function MoreFromStudio({ except }: { except: string }) {
  const others = EBOOKS.filter((e) => e.slug !== except);
  return (
    <div>
      <h2 className="label text-highlight">{product.otherTitle}</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-3">
        {others.map((e) => (
          <li key={e.slug} className="flex items-center gap-4 border-t border-line/40 pt-4">
            <EbookMockup ebook={e} className="w-14 shrink-0" />
            <div className="min-w-0">
              <p className="font-semibold">{e.title}</p>
              <Link
                href={e.slug === EBOOKS[0]!.slug ? '/' : `/ebooks/${e.slug}`}
                className="inline-flex min-h-11 items-center text-body-s underline underline-offset-4 hover:text-highlight"
              >
                {usd(e.price)} · {product.see}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/*
 * /ebooks/<slug> (sitemap 04). O 06 só desenha o título principal (a home); os outros três seguem o mesmo molde:
 * planta com o mockup, carimbo, alguns capítulos em Content row, o que vem no download e o pacote.
 */
export function ProductPage({ ebook }: { ebook: Ebook }) {
  return (
    <main id="content">
      <section aria-labelledby="product-title" className="overflow-hidden bg-bg plan-grid">
        <div
          className={cn(
            container,
            'grid gap-10 pt-10 pb-14 md:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center',
          )}
        >
          <div>
            <Eyebrow>{product.eyebrow(ebook.topic, ebook.pages, ebook.version)}</Eyebrow>
            <h1 id="product-title" className="mt-4 display text-h1">
              {ebook.title}
            </h1>
            <p className="mt-5 max-w-[30rem] text-body-l">{ebook.pitch}</p>
            <PriceStamp
              className="mt-8 max-w-[26rem]"
              title={ebook.title}
              cells={[
                [stamp.format, stamp.formatValue],
                [stamp.pages, String(ebook.pages)],
                [stamp.version, `v${ebook.version}`],
              ]}
              meta={stamp.meta(ebook.pages, ebook.version)}
              price={usd(ebook.price)}
              notes={[stamp.usd, stamp.card]}
              side={{ lines: stamp.bundleLink, href: '/bundle' }}
              cta={{ label: stamp.cta(ebook.price), href: `/checkout?product=${ebook.slug}` }}
            />
          </div>
          <PlanFigure ebook={ebook} className="max-lg:row-start-1 max-lg:mx-auto max-lg:max-w-[36rem]" />
        </div>
      </section>

      <Section labelledBy="chapters-title" className="border-t-2 border-line bg-bg">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <Reveal as="h2" id="chapters-title" className="label text-highlight">
              {product.chaptersTitle}
            </Reveal>
            <ul className="mt-2 border-t border-line/40">
              {ebook.chapters.map((c, i) => (
                <Reveal as="li" key={c.title} i={i}>
                  <SetupRow
                    title={c.title}
                    why={c.why}
                    measure={c.measure}
                    page={product.page(c.page)}
                    symbols={c.symbols}
                  />
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-10">
            <Reveal>
              <h2 className="label text-highlight">{product.includedTitle}</h2>
              <ul className="mt-2">
                {product.included(ebook.pages).map((t) => (
                  <li key={t} className="flex items-center gap-3 border-b border-line/30 py-2.5">
                    <CheckIcon className="size-4" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal i={1}>
              <h2 className="label text-highlight">{product.bundleTitle}</h2>
              <p className="mt-2 mb-4 text-body-s text-text-soft-on-bg">{product.bundleBody}</p>
              <BundleStamp headingLevel="h3" />
            </Reveal>
          </div>
        </div>
        <Reveal className="mt-16">
          <MoreFromStudio except={ebook.slug} />
          <ArrowLink href="/#ebooks" className="mt-6">
            {product.back}
          </ArrowLink>
        </Reveal>
      </Section>
    </main>
  );
}

/** /bundle (sitemap 04): os quatro ebooks por US$79. */
export function BundlePage() {
  return (
    <main id="content">
      <Section labelledBy="bundle-page-title" className="bg-bg plan-grid">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>{bundlePage.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal as="h1" i={1} id="bundle-page-title" className="mt-4 display text-h1">
              <Lines lines={bundlePage.title} />
            </Reveal>
            <Reveal as="p" i={2} className="mt-5 max-w-[32rem] text-body-l">
              {bundlePage.body}
            </Reveal>
            <Reveal i={3} className="mt-10 max-w-[34rem]">
              <Shelf />
            </Reveal>
          </div>
          <Reveal className="lg:pt-6">
            <BundleStamp />
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <h2 className="label text-highlight">{bundlePage.listTitle}</h2>
          <ul className="mt-2 border-t border-line/40">
            {EBOOKS.map((e) => (
              <li
                key={e.slug}
                className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-4 border-b border-line/40 py-4 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto]"
              >
                <EbookMockup ebook={e} />
                <div className="min-w-0">
                  <h3 className="font-display text-h4 font-semibold">{e.title}</h3>
                  <p className="mt-0.5 text-body-s text-text-soft-on-bg">
                    {e.short} <span className="font-mono uppercase">{product.pages(e.pages)}</span>
                  </p>
                </div>
                <ArrowLink
                  href={e.slug === EBOOKS[0]!.slug ? '/' : `/ebooks/${e.slug}`}
                  className="col-start-2 sm:col-start-3"
                >
                  {product.see}
                </ArrowLink>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>
    </main>
  );
}
