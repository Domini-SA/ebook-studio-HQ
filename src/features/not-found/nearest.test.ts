import { distance, nearest } from './nearest';

const KNOWN = ['/', '/bundle', '/access', '/checkout', '/refunds', '/ebooks/clean-field-audio'];

describe('endereço mais próximo do 404', () => {
  it('mede a distância de edição', () => {
    expect(distance('bundel', 'bundle')).toBe(2);
    expect(distance('', 'abc')).toBe(3);
  });

  it('sugere o endereço com erro de digitação', () => {
    expect(nearest('/ebooks/clean-feild-audio', KNOWN)).toBe('/ebooks/clean-field-audio');
    expect(nearest('/bundel', KNOWN)).toBe('/bundle');
    expect(nearest('/Acess/', KNOWN)).toBe('/access');
  });

  it('não inventa sugestão para endereço sem parecido', () => {
    expect(nearest('/wp-admin/login.php', KNOWN)).toBeNull();
    expect(nearest('/xyz', KNOWN)).toBeNull();
  });
});
