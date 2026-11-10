import { newOrderRef, refundUntil, startCheckout } from './api';

const reply = (status: number, body: unknown) =>
  (async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;

describe('checkout hospedado', () => {
  it('gera a referência no formato ES-AAMM-NNNN', () => {
    expect(newOrderRef(new Date(2026, 10, 9).getTime(), 0.0417)).toBe('ES-2611-0417');
    expect(newOrderRef(new Date(2027, 0, 1).getTime(), 0)).toBe('ES-2701-0000');
    expect(newOrderRef(new Date(2027, 0, 1).getTime(), 0.99999)).toBe('ES-2701-9999');
  });

  it('manda só o produto e a referência e devolve a checkout_url', async () => {
    let sent: RequestInit | undefined;
    const fetcher = (async (_url: string, init?: RequestInit) => {
      sent = init;
      return new Response(JSON.stringify({ status: 'ok', checkout_url: 'https://pay.example/x' }), { status: 200 });
    }) as unknown as typeof fetch;
    await expect(startCheckout('bundle', 'ES-1', fetcher)).resolves.toBe('https://pay.example/x');
    expect(JSON.parse(String(sent?.body))).toEqual({ product: 'bundle', ref: 'ES-1' });
  });

  it('falha sem credenciais (503) ou sem checkout_url', async () => {
    await expect(startCheckout('bundle', 'ES-1', reply(503, { code: 'not_configured' }))).rejects.toThrow();
    await expect(startCheckout('bundle', 'ES-1', reply(200, { status: 'ok' }))).rejects.toThrow();
  });

  it('conta o prazo de reembolso a partir da compra', () => {
    expect(refundUntil(new Date(2026, 10, 9), 14)).toBe('Nov 23, 2026');
  });
});
