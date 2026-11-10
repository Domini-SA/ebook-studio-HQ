import { AnimatePresence, motion } from 'motion/react';
import { Fragment, useMemo, useState } from 'react';

import { FEATURED, productBySlug, usdCents } from '@/shared/catalog';
import { BRAND, checkout } from '@/shared/content';
import { AlertIcon, BackIcon, Button, cn, EbookMockup, LockIcon, PlusIcon, Spinner } from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

type State = 'idle' | 'processing' | 'network' | 'declined';

/*
 * Checkout 2thx (06, 7 estados): painel do pedido em cobalto à esquerda, pagamento no branco à direita. O cartão é
 * digitado na página hospedada da 2thx (Stripe Connect via Dominipay), então aqui ficam: inicial · processando
 * (sem clique duplo) · recusado (o provedor volta com ?payment=declined) · erro de rede. Sucesso = /thanks?ref=…
 * Produto por ?product=<slug> ou ?product=bundle (padrão: The Lighting Diagram Book). Abaixo de 768 o resumo vira
 * faixa recolhível acima do pagamento.
 */
export function CheckoutPage() {
  const { search } = useLocation();
  const product = productBySlug(search.get('product')) ?? productBySlug(FEATURED.slug)!;
  const bundle = product.ebooks.length > 1;
  const declined = ['declined', 'failed', 'canceled'].includes(search.get('payment') ?? '');
  const [state, setState] = useState<State>(declined ? 'declined' : 'idle');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const ref = useMemo(() => newOrderRef(), []);
  const busy = state === 'processing';
  const main = product.ebooks[0]!;

  const pay = async () => {
    if (busy) return;
    setState('processing');
    saveOrder(ref, product.slug);
    try {
      window.location.assign(await startCheckout(product.slug, ref));
    } catch {
      setState('network');
    }
  };

  const alert = state === 'network' ? checkout.network : state === 'declined' ? checkout.declined : null;
  const meta = bundle
    ? checkout.meta(
        product.ebooks.reduce((n, e) => n + e.pages, 0),
        checkout.bundleExtra,
      )
    : checkout.meta(main.pages, main.slug === FEATURED.slug ? checkout.setups : `v${main.version}`);

  return (
    <main id="content" className="grid min-h-svh bg-surface md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      {/* Pedido */}
      <div className="bg-bg px-5 pt-5 pb-4 md:px-10 md:pt-14 md:pb-14 lg:pl-[max(4rem,calc(50vw-40rem))]">
        <div className="max-w-[24rem]">
          <Link
            href="/"
            className="-ml-1 inline-flex min-h-11 items-center gap-2 px-1 text-body-s hover:underline hover:underline-offset-4"
          >
            <BackIcon className="size-4" />
            {checkout.back}
          </Link>
          <p className="mt-3 font-mono text-logo font-medium tracking-[0.04em] uppercase">{BRAND}</p>

          <button
            type="button"
            className="mt-4 flex min-h-12 w-full items-center justify-between gap-4 border-t-2 border-line text-left text-body-m font-semibold md:hidden"
            aria-expanded={summaryOpen}
            aria-controls="order-summary"
            onClick={() => setSummaryOpen((o) => !o)}
          >
            {checkout.summaryToggle(product.title, product.price)}
            <PlusIcon open={summaryOpen} />
          </button>

          <div id="order-summary" className={cn('md:block', !summaryOpen && 'hidden')}>
            <div className="mt-4 flex items-center gap-4 md:mt-6">
              <div className={cn('flex shrink-0 items-end', bundle ? '-space-x-6 pr-2' : '')}>
                {product.ebooks.map((e) => (
                  <EbookMockup key={e.slug} ebook={e} className={bundle ? 'w-12' : 'w-24'} />
                ))}
              </div>
              <div className="min-w-0">
                <h1 className="font-display text-h4 font-semibold">{product.title}</h1>
                <p className="mt-1 font-mono text-[0.6875rem] uppercase">{meta}</p>
                <p className="mt-1.5 display text-[1.75rem] leading-none text-highlight">{usdCents(product.price)}</p>
              </div>
            </div>
            <dl className="mt-6 border-t-2 border-line text-body-s">
              <div className="flex justify-between border-b border-line/40 py-3">
                <dt>{checkout.subtotal}</dt>
                <dd>{usdCents(product.price)}</dd>
              </div>
              <div className="flex justify-between border-b border-line/40 py-3">
                <dt>{checkout.tax}</dt>
                <dd>{checkout.zero}</dd>
              </div>
              <div className="flex justify-between border-b border-line/40 py-3 font-semibold">
                <dt>{checkout.total}</dt>
                <dd>{checkout.totalValue(product.price)}</dd>
              </div>
            </dl>
            <p className="mt-4 text-body-s">{checkout.oneTime}</p>
          </div>
        </div>
      </div>

      {/* Pagamento */}
      <div className="on-light px-5 pt-8 pb-16 text-ink md:px-12 md:pt-24 lg:px-24">
        <motion.div className="max-w-[24rem]" variants={cascade} initial="hidden" animate="shown">
          <motion.h2 variants={cascadeItem} className="display text-h3">
            {checkout.title}
          </motion.h2>

          <AnimatePresence initial={false}>
            {alert && (
              <motion.div
                role="alert"
                className="overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: duration.base, ease: easing.standard }}
              >
                <div className="mt-5 flex gap-3 border-l-4 border-error bg-error-surface p-4 text-error">
                  <AlertIcon className="mt-0.5" />
                  <div>
                    <p className="text-body-s font-semibold">{alert.title}</p>
                    <p className="mt-1 text-body-s">{alert.body}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.p variants={cascadeItem} className="mt-5 text-body-m text-text-soft">
            {checkout.body}
          </motion.p>

          <motion.div variants={cascadeItem} className="mt-6">
            <h3 className="label text-accent">{checkout.stepsTitle}</h3>
            <ol className="mt-2 border-t border-border">
              {checkout.steps.map((s, i) => (
                <li key={s} className="flex gap-4 border-b border-border py-2.5 text-body-s">
                  <span className="font-mono text-accent">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </motion.div>

          <motion.div variants={cascadeItem}>
            <Button variant="cobalt" onClick={pay} loading={busy} className="mt-7 w-full">
              <span role={busy ? 'status' : undefined}>
                {busy
                  ? checkout.processing
                  : state === 'idle'
                    ? checkout.pay(product.price)
                    : checkout.retry(product.price)}
              </span>
            </Button>
          </motion.div>

          {busy ? (
            <p className="mt-4 flex items-center gap-2 text-body-s text-text-soft">
              <Spinner className="size-4" />
              {checkout.processingNote}
            </p>
          ) : (
            state === 'network' && (
              <Link href="/access" className="mt-3 inline-flex min-h-11 items-center text-body-s text-accent underline">
                {checkout.checkLibrary}
              </Link>
            )
          )}

          <motion.p
            variants={cascadeItem}
            className="mt-5 flex flex-wrap items-center gap-x-1.5 text-body-s text-text-soft"
          >
            <LockIcon className="size-4" />
            {checkout.secure}
            {checkout.legal.map((l) => (
              <Fragment key={l.href}>
                <span aria-hidden>·</span>
                <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-accent hover:underline">
                  {l.label}
                </Link>
              </Fragment>
            ))}
          </motion.p>
        </motion.div>
      </div>
    </main>
  );
}
