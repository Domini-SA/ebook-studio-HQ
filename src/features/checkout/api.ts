// O browser só manda o produto e a referência do pedido: preço e credenciais ficam no servidor (server/checkout.mjs).
export const ORDER_KEY = 'ebookstudio:order';

export type CheckoutResponse = { status?: string; checkout_url?: string; message?: string };
export type SavedOrder = { id: string; product: string; at: string };

const pad = (n: number, w = 2) => String(n).padStart(w, '0');

/** Referência no formato do 06: ES-AAMM-NNNN (ano e mês da compra + 4 dígitos). */
export const newOrderRef = (now = Date.now(), rand = Math.random()) => {
  const d = new Date(now);
  return `ES-${pad(d.getFullYear() % 100)}${pad(d.getMonth() + 1)}-${pad(Math.floor(rand * 10_000), 4)}`;
};

export async function startCheckout(product: string, ref: string, fetcher: typeof fetch = fetch): Promise<string> {
  const res = await fetcher('/api/checkout', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ product, ref }),
  });
  const data = (await res.json().catch(() => ({}))) as CheckoutResponse;
  if (!res.ok || !data.checkout_url) throw new Error(data.message ?? 'checkout_unavailable');
  return data.checkout_url;
}

export function saveOrder(ref: string, product: string) {
  try {
    const order: SavedOrder = { id: ref, product, at: new Date().toISOString() };
    window.sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
  } catch {
    // navegação privada sem storage: a referência volta na URL de retorno (?ref=)
  }
}

export function readOrder(): SavedOrder | null {
  try {
    const raw = window.sessionStorage.getItem(ORDER_KEY);
    return raw ? (JSON.parse(raw) as SavedOrder) : null;
  } catch {
    return null;
  }
}

/** Prazo de reembolso contado da data da compra (06, /thanks). */
export function refundUntil(from: Date, days: number) {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
