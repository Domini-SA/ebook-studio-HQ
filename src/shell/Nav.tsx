import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Fragment, useEffect, useRef, useState } from 'react';

import { ctaLabel, nav } from '@/shared/content';
import { ButtonLink, CloseIcon, cn, container, MenuIcon } from '@/shared/design-system';
import { meterPct, useMeter } from '@/shared/motion/meter';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { Link, usePathname } from '@/shared/router';

const MINOR = [0.2, 0.4, 0.6, 0.8];

/** Marcador da régua: triângulo em tungstênio sob o fio, vai até o metro da seção (base 200 ms). */
function Marker({ m }: { m: number }) {
  return (
    <motion.span
      aria-hidden
      className="absolute top-[calc(100%+2px)] -ml-[7px] block size-0 border-x-[7px] border-b-[11px] border-x-transparent border-b-highlight"
      initial={false}
      animate={{ left: `${meterPct(m)}%` }}
      transition={{ duration: duration.base, ease: easing.standard }}
    />
  );
}

/** Ticks da régua: metro cheio mais alto, décimos de 0,2 m (o módulo de 38 px da grade). */
function Ticks({ minor = true }: { minor?: boolean }) {
  return (
    <>
      {[0, 1, 2, 3, 4, 5, 6].map((m) => (
        <Fragment key={m}>
          <span aria-hidden className="absolute bottom-0 h-3.5 w-0.5 bg-line" style={{ left: `${meterPct(m)}%` }} />
          {minor &&
            m < 6 &&
            MINOR.map((d) => (
              <span
                key={d}
                aria-hidden
                className="absolute bottom-0 h-1.5 w-px bg-line"
                style={{ left: `${meterPct(m + d)}%` }}
              />
            ))}
        </Fragment>
      ))}
    </>
  );
}

/*
 * Nav — régua (07): a régua é a navegação. 2 m Ebooks, 4 m Bundle, 6 m FAQ; o marcador acompanha a seção.
 * Rótulos com alvo de 44 px; a distância em metros é aria-hidden. Abaixo de 1024: régua compacta com o metro atual
 * e menu de 44 px, que abre a régua vertical em tela cheia. Foco vai para o "fechar" e volta ao "menu".
 */
export function Nav() {
  const path = usePathname();
  const m = useMeter();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const toggle = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const btn = toggle.current;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      btn?.focus();
    };
  }, [open]);

  const close = () => setOpenOn(null);
  const home = path === '/';

  return (
    <header className="sticky top-0 z-50 bg-bg">
      <div className={cn(container, 'relative flex h-14 items-stretch gap-6 lg:gap-10')}>
        <Link
          href="/"
          className="inline-flex min-h-11 shrink-0 items-center font-mono text-logo font-medium tracking-[0.04em] uppercase"
          aria-label={`${nav.brand}, home`}
        >
          {nav.brand}
        </Link>

        {/* Régua completa (≥ 1024) */}
        <nav aria-label="Main" className="relative hidden flex-1 lg:block">
          <div className="absolute inset-y-0 right-36 left-0">
            <Ticks />
            <ul>
              {nav.marks.map((mk) => {
                const here = home && m === mk.m;
                return (
                  <li
                    key={mk.m}
                    className="absolute top-0 flex h-[calc(100%-0.75rem)] items-start pt-2.5 pl-2"
                    style={{ left: `${meterPct(mk.m)}%` }}
                  >
                    <span aria-hidden className={cn('label whitespace-nowrap', here && 'text-highlight')}>
                      {nav.meters(mk.m)}
                    </span>
                    {mk.href && (
                      <Link
                        href={mk.href}
                        className={cn(
                          '-mt-2.5 ml-1 inline-flex min-h-11 items-start px-1 pt-2.5 label whitespace-nowrap hover:text-highlight hover:underline hover:underline-offset-4',
                          here && 'text-highlight',
                        )}
                      >
                        {mk.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
            <Marker m={home ? m : 0} />
          </div>
          <Link
            href={nav.library.href}
            aria-current={path === nav.library.href ? 'page' : undefined}
            className="absolute top-0 right-0 inline-flex min-h-11 items-start pt-2.5 label underline underline-offset-4 hover:text-highlight"
          >
            {nav.library.label}
          </Link>
        </nav>

        {/* Régua compacta (< 1024) */}
        <div className="relative flex-1 lg:hidden" aria-hidden>
          <Ticks minor={false} />
          <span className="absolute top-2.5 right-0 label">{nav.meters(home ? m : 0)}</span>
          <Marker m={home ? m : 0} />
        </div>
        <button
          ref={toggle}
          type="button"
          className="-mr-2.5 inline-flex size-11 items-center justify-center self-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={nav.menu}
          onClick={() => setOpenOn(path)}
        >
          <MenuIcon />
        </button>
      </div>
      <div aria-hidden className="h-0.5 bg-line" />

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg-deep px-5 pb-8 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : duration.base, ease: easing.standard }}
          >
            <div className="flex min-h-14 items-center justify-between">
              <span className="font-mono text-logo font-medium tracking-[0.04em] uppercase">{nav.brand}</span>
              <button
                ref={closeBtn}
                type="button"
                onClick={close}
                aria-label={nav.close}
                className="-mr-2.5 inline-flex size-11 items-center justify-center"
              >
                <CloseIcon />
              </button>
            </div>
            <motion.ul
              className="relative mt-8 ml-1 border-l-2 border-line py-2"
              variants={cascade}
              initial="hidden"
              animate="shown"
            >
              {nav.menuItems.map((it) => {
                const here = home && m === it.m;
                return (
                  <motion.li key={it.m} variants={cascadeItem} className="relative">
                    <span aria-hidden className="absolute top-1/2 left-0 h-0.5 w-4 bg-line" />
                    <Link
                      href={it.href}
                      onClick={close}
                      aria-current={here ? 'location' : undefined}
                      className={cn(
                        'flex min-h-16 items-center gap-8 pl-8 hover:text-highlight',
                        here && 'text-highlight',
                      )}
                    >
                      <span aria-hidden className="w-8 label">
                        {nav.meters(it.m)}
                      </span>
                      <span className="display text-nav-big">{it.label}</span>
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>
            <Link
              href={nav.library.href}
              onClick={close}
              className="mt-8 inline-flex min-h-11 items-center self-start underline underline-offset-4 hover:text-highlight"
            >
              {nav.libraryLine}
            </Link>
            <ButtonLink href="/checkout" className="mt-6 self-start" onClick={close}>
              {ctaLabel}
            </ButtonLink>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
