import { useEffect, useSyncExternalStore } from 'react';

/*
 * Metro atual da régua (07, "Régua acompanha o scroll"): 0 m no topo, 2 m Ebooks, 4 m Bundle, 6 m FAQ.
 * A home liga as seções com data-meter; nas outras páginas o marcador fica em 0 m.
 */
let meter = 0;
const listeners = new Set<() => void>();

export function setMeter(m: number) {
  if (m === meter) return;
  meter = m;
  listeners.forEach((l) => l());
}

export const useMeter = () =>
  useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => meter,
  );

/** Posição do metro na régua de 0 a 6 m, em %. */
export const meterPct = (m: number, max = 6) => (Math.min(Math.max(m, 0), max) / max) * 100;

/** Observa as seções com data-meter: a que cruza a faixa do meio da tela define o metro. */
export function useMeterSections() {
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('[data-meter]')];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setMeter(Number(e.target.getAttribute('data-meter')));
        });
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      setMeter(0);
    };
  }, []);
}
