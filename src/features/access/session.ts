// Sessão simulada no navegador. Na versão real, o link mágico traz um token assinado e o servidor libera a biblioteca.
const KEY = 'ebookstudio:access';

export type Session = { email: string; since: string; products: string[] };

export function readSession(): Session | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Partial<Session>;
    return s.email ? { email: s.email, since: s.since ?? '', products: s.products ?? [] } : null;
  } catch {
    return null;
  }
}

export function writeSession(email: string, products: string[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ email, since: new Date().toISOString(), products }));
  } catch {
    // Navegação privada sem storage: a biblioteca abre só nesta visita.
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignora
  }
}
