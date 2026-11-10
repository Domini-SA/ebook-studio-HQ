import { BRAND, CONTACT, footer, SYMBOL_NAMES, TAGLINE } from '@/shared/content';
import { cn, container, SymbolIcon } from '@/shared/design-system';
import { Link } from '@/shared/router';

/** Rodapé (07): azul-capa, com a legenda de símbolos que ensina a ler a planta. */
export function Footer() {
  return (
    <footer className="bg-bg-deep">
      <div className={cn(container, 'pt-12 pb-8 md:pt-16')}>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="font-mono text-logo font-medium tracking-[0.04em] uppercase">{BRAND}</p>
            <p className="mt-3 max-w-[20rem] text-body-s">{TAGLINE}</p>
          </div>
          <div>
            <h2 className="label text-highlight">{footer.legendTitle}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {footer.legendOrder.map((s) => (
                <li key={s} className="flex items-center gap-3 text-body-s">
                  <SymbolIcon name={s} />
                  {SYMBOL_NAMES[s]}
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer" className="md:col-span-2 lg:col-span-1">
            <ul className="flex flex-col">
              {footer.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-11 items-center text-body-s underline-offset-4 hover:text-highlight hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${CONTACT}`}
                  className="inline-flex min-h-11 items-center text-body-s underline-offset-4 hover:text-highlight hover:underline"
                >
                  {CONTACT}
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line/25 pt-6 label leading-[1.5] lg:flex-row lg:justify-between">
          <p>{footer.copyright}</p>
          <p>{footer.refund}</p>
        </div>
      </div>
    </footer>
  );
}
