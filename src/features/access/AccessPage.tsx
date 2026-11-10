import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';

import { readOrder } from '@/features/checkout/api';
import { EBOOKS, ebookBySlug, FEATURED, productBySlug, usd, type Ebook } from '@/shared/catalog';
import { access, DEMO_EMAIL, filesFor, type LibraryFile } from '@/shared/content';
import {
  AlertIcon,
  Button,
  ButtonLink,
  CheckIcon,
  cn,
  container,
  DownloadIcon,
  EbookMockup,
  Eyebrow,
  Field,
  FileIcon,
  Lines,
  RetryIcon,
  Spinner,
  SymbolPaths,
} from '@/shared/design-system';
import { cascade, cascadeItem, drawVariants, duration, easing } from '@/shared/motion/tokens';
import { useDraw } from '@/shared/motion/useDraw';
import { Link, navigate, useLocation } from '@/shared/router';

import { clearSession, readSession, writeSession, type Session } from './session';

type View = 'signIn' | 'sent' | 'expired' | 'pending' | 'library';

/** Ebooks liberados pelo último pedido deste navegador (o pacote libera os quatro). Sem pedido: o título principal. */
const ownedFromOrder = () => (productBySlug(readOrder()?.product)?.ebooks ?? [FEATURED]).map((e) => e.slug);

/**
 * /access (06): "OPEN YOUR LIBRARY." no cobalto para entrar com o e-mail da compra (link de 30 min, sem senha) e a
 * biblioteca no claro. Demonstração por URL: ?token=demo · ?token=expired · ?order=pending · ?files=preparing ·
 * ?download=fail.
 */
export function AccessPage() {
  const { search } = useLocation();
  const [, setSignedOut] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const token = search.get('token');
  const pending = search.get('order') === 'pending';

  // Link mágico válido: abre a sessão e tira o token da URL.
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(sentTo ?? readSession()?.email ?? DEMO_EMAIL, ownedFromOrder());
    navigate('/access', { replace: true });
  }, [token, sentTo]);

  const current = readSession();
  let view: View = 'signIn';
  if (token === 'expired') view = 'expired';
  else if (pending) view = 'pending';
  else if (current) view = 'library';
  else if (sentTo) view = 'sent';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: duration.fast } }}
      >
        {view === 'signIn' && <SignIn onSent={setSentTo} />}
        {view === 'sent' && sentTo && (
          <Frame eyebrow={access.sent.eyebrow} title={access.sent.title} tone="success">
            <p role="status" className="mt-5 text-body-l">
              {access.sent.body(sentTo)}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/access?token=demo">{access.sent.demo}</ButtonLink>
              <Button variant="outline" onClick={() => setSentTo(null)}>
                {access.sent.other}
              </Button>
            </div>
          </Frame>
        )}
        {view === 'expired' && (
          <Frame eyebrow={access.expired.eyebrow} title={access.expired.title}>
            <p role="status" className="mt-5 text-body-l">
              {access.expired.body}
            </p>
            <ButtonLink href="/access" className="mt-8">
              {access.expired.cta}
            </ButtonLink>
          </Frame>
        )}
        {view === 'pending' && <Pending />}
        {view === 'library' && current && (
          <Library
            session={current}
            preparing={search.get('files') === 'preparing'}
            fail={search.get('download') === 'fail'}
            onSignOut={() => {
              clearSession();
              setSentTo(null);
              setSignedOut((n) => n + 1);
            }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/** A chave da planta (06): sujeito com cadeado em tungstênio, luz dura e câmera, com a chamada "One key, one email". */
function KeyPlan() {
  const draw = useDraw('mount');
  return (
    <div aria-hidden className="relative">
      <motion.svg
        viewBox="0 0 340 300"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full"
        {...draw}
      >
        <g className="text-line">
          <SymbolPaths name="subject" x={150} y={150} size={300} order={0} stroke={2} />
          <SymbolPaths name="camera" x={60} y={262} size={48} order={2} />
        </g>
        <g className="text-highlight">
          <SymbolPaths name="hard" x={290} y={48} size={64} order={2} />
          <motion.path
            d="M134 150h32v28h-32zM140 150v-9a10 10 0 0 1 20 0v9"
            strokeWidth="2.5"
            variants={drawVariants}
            custom={1}
          />
        </g>
      </motion.svg>
      <p className="absolute right-0 bottom-6 label">
        <span className="mr-3">A</span>
        {access.signIn.tag}
      </p>
    </div>
  );
}

/** Tela de acesso no cobalto (06): texto à esquerda, planta da chave à direita a partir de 1024. */
function Frame({
  eyebrow,
  title,
  tone,
  children,
}: {
  eyebrow: string;
  title: readonly string[];
  tone?: 'success';
  children: ReactNode;
}) {
  return (
    <main id="content" className="min-h-[calc(100svh-3.5rem)] bg-bg plan-grid">
      <div
        className={cn(
          container,
          'grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]',
        )}
      >
        <motion.div className="max-w-[34rem]" variants={cascade} initial="hidden" animate="shown">
          <motion.div variants={cascadeItem}>
            <Eyebrow className={cn(tone === 'success' && 'text-success-on-bg')}>{eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-4 display text-h1">
            <Lines lines={title} />
          </motion.h1>
          <motion.div variants={cascadeItem}>{children}</motion.div>
        </motion.div>
        <div className="max-lg:hidden">
          <KeyPlan />
        </div>
      </div>
    </main>
  );
}

function SignIn({ onSent }: { onSent: (email: string) => void }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(access.signIn.error);
      input.current?.focus();
      return;
    }
    setSending(true);
    // Mesma resposta para e-mail com ou sem compra: não revela quem comprou.
    window.setTimeout(() => onSent(email.trim()), 900);
  }

  return (
    <Frame eyebrow={access.signIn.eyebrow} title={access.signIn.title}>
      <p className="mt-5 text-body-l">{access.signIn.body}</p>
      <form noValidate onSubmit={submit} className="mt-8 max-w-[24rem]">
        <Field
          surface="cobalt"
          inputRef={input}
          label={access.signIn.label}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={access.signIn.placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          readOnly={sending}
          hint={access.signIn.hint}
          error={error}
        />
        <Button type="submit" loading={sending} className="mt-6 max-sm:w-full">
          {sending ? access.signIn.sending : access.signIn.submit}
        </Button>
      </form>
      <p className="mt-8 max-w-[26rem] text-body-s text-text-soft-on-bg">{access.signIn.lost}</p>
    </Frame>
  );
}

// Demonstração: depois de 8 s o pagamento "confirma" e a biblioteca abre.
function Pending() {
  useEffect(() => {
    const t = window.setTimeout(() => {
      writeSession(readSession()?.email ?? DEMO_EMAIL, ownedFromOrder());
      navigate('/access', { replace: true });
    }, 8_000);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <Frame eyebrow={access.pending.eyebrow} title={access.pending.title}>
      <p role="status" className="mt-5 text-body-l">
        {access.pending.body}
      </p>
      <p className="mt-6 flex items-center gap-3 text-body-s">
        <Spinner />
        {access.pending.checking}
      </p>
    </Frame>
  );
}

function Library({
  session,
  onSignOut,
  preparing: preparingAtStart,
  fail,
}: {
  session: Session;
  onSignOut: () => void;
  preparing: boolean;
  fail: boolean;
}) {
  const [preparing, setPreparing] = useState(preparingAtStart);
  useEffect(() => {
    if (!preparing) return;
    const t = window.setTimeout(() => setPreparing(false), 6_000);
    return () => window.clearTimeout(t);
  }, [preparing]);

  const owned = session.products.map(ebookBySlug).filter((e): e is Ebook => Boolean(e));
  const mine = owned.length ? owned : [FEATURED];
  const others = EBOOKS.filter((e) => !mine.includes(e));

  return (
    <main id="content" className="on-light min-h-[calc(100svh-3.5rem)] bg-surface-page text-ink">
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className={cn(
          container,
          'grid gap-12 pt-10 pb-16 md:pt-14 md:pb-24 xl:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] xl:gap-16',
        )}
      >
        <div>
          <motion.div variants={cascadeItem} className="flex flex-wrap items-center justify-between gap-x-6">
            <Eyebrow tone="accent">{access.library.eyebrow(session.email)}</Eyebrow>
            <button
              type="button"
              onClick={onSignOut}
              className="min-h-11 text-body-s font-semibold text-accent underline-offset-4 hover:underline"
            >
              {access.library.signOut}
            </button>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-3 max-w-[40rem] display text-h2">
            {preparing ? access.library.almost(mine.length) : access.library.title(mine.length)}
          </motion.h1>

          <div aria-live="polite">
            <AnimatePresence initial={false}>
              {preparing && (
                <motion.p
                  className="mt-6 overflow-hidden border-l-4 border-accent bg-surface-tint px-4 py-3.5 text-body-s"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: duration.base, ease: easing.standard }}
                >
                  {access.library.preparingNote}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {mine.map((e) => (
            <motion.section
              key={e.slug}
              variants={cascadeItem}
              aria-labelledby={`lib-${e.slug}`}
              className="mt-6 border border-border bg-surface p-5 md:p-6"
            >
              <div className="flex items-center gap-5">
                <EbookMockup ebook={e} className="w-20 shrink-0 md:w-24" />
                <div className="min-w-0">
                  <h2 id={`lib-${e.slug}`} className="display text-h3">
                    {e.title}
                  </h2>
                  <p className="mt-1.5 text-body-s text-text-soft">
                    {access.library.versionLine(e.version, session.email)}
                  </p>
                </div>
              </div>
              <ul className="mt-5">
                {filesFor(e.slug, e.title).map((f) => (
                  <li key={f.id} className="border-t border-border">
                    <FileRow file={f} preparing={preparing} fail={fail} />
                  </li>
                ))}
              </ul>
            </motion.section>
          ))}
        </div>

        {others.length > 0 && (
          <motion.aside variants={cascadeItem} aria-labelledby="more-title" className="xl:pt-9">
            <h2 id="more-title" className="label text-accent">
              {access.library.moreTitle}
            </h2>
            <ul className="mt-3">
              {others.map((e) => (
                <li key={e.slug} className="flex gap-4 border-b border-border py-3.5">
                  <EbookMockup ebook={e} className="w-12 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="font-semibold">{e.title}</h3>
                    <p className="mt-0.5 text-body-s text-text-soft">{e.short}</p>
                    <Link
                      href={`/ebooks/${e.slug}`}
                      className="inline-flex min-h-11 items-center text-body-s text-accent underline underline-offset-4"
                    >
                      {usd(e.price)} · {access.library.see}
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-body-s text-text-soft">{access.library.bundleLine}</p>
          </motion.aside>
        )}
      </motion.div>
    </main>
  );
}

type Status = 'idle' | 'starting' | 'done' | 'failed';

/** Arquivo da biblioteca (06): ícone, nome e tamanho em mono, botão cobalto "Download" ou "Preparing…". */
function FileRow({ file, preparing, fail }: { file: LibraryFile; preparing: boolean; fail: boolean }) {
  const [status, setStatus] = useState<Status>('idle');
  const run = () => {
    if (status === 'starting') return;
    setStatus('starting');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'done'), 1000);
  };
  const label = {
    idle: access.library.download,
    starting: access.library.starting,
    done: access.library.done,
    failed: access.library.retry,
  }[status];

  return (
    <div className="py-3.5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex min-w-0 items-start gap-3">
          <FileIcon className="mt-0.5 size-5 text-accent" />
          <div className="min-w-0">
            <p className="font-semibold break-words">{file.name}</p>
            <p className="mt-0.5 label text-text-soft">{preparing ? access.library.preparingMeta : file.size}</p>
          </div>
        </div>
        {preparing ? (
          <p className="inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-5 font-semibold text-on-accent sm:min-w-[9.5rem]">
            <Spinner className="size-4" />
            {access.library.preparing}
          </p>
        ) : (
          <Button
            variant={status === 'failed' ? 'outline-light' : 'cobalt'}
            size="m"
            onClick={run}
            loading={status === 'starting'}
            aria-label={`${access.library.downloadA11y(file.name)}${status !== 'idle' ? ` — ${label}` : ''}`}
            className={cn('w-full sm:w-auto sm:min-w-[9.5rem]', status === 'failed' && 'border-error text-error')}
          >
            {status === 'idle' && <DownloadIcon className="size-4" />}
            {status === 'done' && <CheckIcon className="size-4" />}
            {status === 'failed' && <RetryIcon className="size-4" />}
            {label}
          </Button>
        )}
      </div>
      {status === 'failed' && (
        <p role="alert" className="mt-3 flex items-start gap-2 text-body-s text-error">
          <AlertIcon className="mt-0.5 size-4" />
          {access.library.failNote}
        </p>
      )}
    </div>
  );
}
