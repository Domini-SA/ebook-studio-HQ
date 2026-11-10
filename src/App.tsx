import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect } from 'react';

import { AccessPage } from '@/features/access/AccessPage';
import { CheckoutPage } from '@/features/checkout/CheckoutPage';
import { HomePage } from '@/features/home/HomePage';
import { LegalPage } from '@/features/legal/LegalPage';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';
import { BundlePage, ProductPage } from '@/features/product/ProductPage';
import { ThanksPage } from '@/features/thanks/ThanksPage';
import { ebookBySlug, FEATURED } from '@/shared/catalog';
import { BRAND, legal, nav } from '@/shared/content';
import { pageVariants } from '@/shared/motion/tokens';
import { navigate, usePathname } from '@/shared/router';
import { Footer } from '@/shell/Footer';
import { Nav } from '@/shell/Nav';

const productPath = (path: string) => /^\/ebooks\/([a-z-]+)$/.exec(path)?.[1];

function titleFor(path: string) {
  const fixed: Record<string, string> = {
    '/': `${FEATURED.title} · ${BRAND}`,
    '/bundle': `All four ebooks · ${BRAND}`,
    '/checkout': `Checkout · ${BRAND}`,
    '/thanks': `Thank you · ${BRAND}`,
    '/access': `Your library · ${BRAND}`,
  };
  if (fixed[path]) return fixed[path];
  if (legal[path]) return `${legal[path].eyebrow} · ${BRAND}`;
  const e = ebookBySlug(productPath(path));
  return e ? `${e.title} · ${BRAND}` : null;
}

function pageFor(path: string) {
  if (path === '/') return <HomePage />;
  if (path === '/bundle') return <BundlePage />;
  if (path === '/checkout') return <CheckoutPage />;
  if (path === '/thanks') return <ThanksPage />;
  if (path === '/access') return <AccessPage />;
  if (legal[path]) return <LegalPage path={path} />;
  const e = ebookBySlug(productPath(path));
  if (e) return <ProductPage ebook={e} />;
  return <NotFoundPage />;
}

/*
 * Endereços do sitemap (04) sem tela própria no 06: /faq e /ebooks levam às seções da home, e o título principal
 * (/ebooks/lighting-diagram-book) é a própria home.
 */
function redirectFor(path: string) {
  if (path === '/faq') return '/#faq';
  if (path === '/ebooks') return '/#ebooks';
  if (path === `/ebooks/${FEATURED.slug}`) return '/';
  return null;
}

export function App() {
  const path = usePathname();
  // O checkout é uma tela de foco (06): sem régua nem rodapé, só "Back to Ebook Studio".
  const focus = path === '/checkout';
  const redirect = redirectFor(path);

  useEffect(() => {
    if (redirect) navigate(redirect, { replace: true });
  }, [redirect]);

  useEffect(() => {
    const title = titleFor(path);
    document.title = title ?? `Off the plan · ${BRAND}`;
    // O status HTTP 404 real fica no nginx; aqui só evita indexar a página.
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!title) {
      robots ??= Object.assign(document.createElement('meta'), { name: 'robots' });
      robots.content = 'noindex';
      document.head.append(robots);
    } else robots?.remove();
    // Âncora (/#faq vindo de outra página): rola até a seção depois que a página entra.
    if (window.location.hash) {
      const t = window.setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 320);
      return () => window.clearTimeout(t);
    }
  }, [path]);

  if (redirect) return null;

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-primary focus:px-4 focus:py-3 focus:font-semibold focus:text-on-primary"
      >
        {nav.skip}
      </a>
      {!focus && <Nav />}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={path} variants={pageVariants} initial="hidden" animate="shown" exit="exit">
          {pageFor(path)}
          {!focus && <Footer />}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
