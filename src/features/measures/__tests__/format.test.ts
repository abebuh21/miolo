import { converter } from '../convert';
import { formatarMedida, formatarNumeroDeMedida } from '../format';
import { decomporNumero } from '../number-rule';

function caixas(valor: number, unidade: 'ml' | 'g', ingrediente: string) {
  const r = converter({ valor, unidade, ingrediente });
  if (r.tipo !== 'convertido') throw new Error(r.tipo);
  return {
    sopa: formatarMedida(r.colherDeSopa, 'colher de sopa'),
    cha: formatarMedida(r.colherDeCha, 'colher de chá'),
    xicara: formatarMedida(r.xicara, 'xícara'),
    quarta: r.quarta ? formatarMedida(r.quarta.valor, r.quarta.unidade, { aproximado: true }) : null,
  };
}

describe('exemplos do protótipo', () => {
  it('100 ml de óleo vegetal', () => {
    expect(caixas(100, 'ml', 'óleo vegetal')).toEqual({
      sopa: '6⅔ col. sopa',
      cha: '20 col. chá',
      xicara: '≈ 0,4 xícara',
      quarta: '≈ 91 g',
    });
  });

  it('10 g de fermento biológico seco', () => {
    expect(caixas(10, 'g', 'fermento biológico seco')).toEqual({
      sopa: '≈ 1 col. sopa',
      cha: '≈ 3 col. chá',
      xicara: '≈ ¹⁄₁₆ xícara',
      quarta: '≈ 15 ml',
    });
  });

  it('600 g de farinha de trigo: 5 xícaras, sem ≈', () => {
    expect(formatarMedida(5, 'xícara')).toBe('5 xícaras');
    expect(caixas(600, 'g', 'farinha de trigo').xicara).toBe('5 xícaras');
  });
});

describe('frações', () => {
  it.each([
    [0.25, '¼'],
    [1 / 3, '⅓'],
    [0.5, '½'],
    [2 / 3, '⅔'],
    [0.75, '¾'],
    [0.125, '⅛'],
    [0.0625, '¹⁄₁₆'],
    [1.5, '1½'],
    [6 + 2 / 3, '6⅔'],
    [2.0625, '2¹⁄₁₆'],
  ])('%p vira %s, exato', (valor, texto) => {
    expect(formatarNumeroDeMedida(valor)).toEqual({ texto, aproximado: false });
  });

  it('arredonda para a fração mais próxima dentro da tolerância e marca ≈', () => {
    expect(formatarNumeroDeMedida(0.34)).toEqual({ texto: '⅓', aproximado: true });
    expect(formatarNumeroDeMedida(0.74)).toEqual({ texto: '¾', aproximado: true });
    expect(formatarNumeroDeMedida(2.98)).toEqual({ texto: '3', aproximado: true });
  });

  it('fora da tolerância, usa decimal com vírgula', () => {
    expect(formatarNumeroDeMedida(5 / 12)).toEqual({ texto: '0,4', aproximado: true });
    expect(formatarNumeroDeMedida(0.1)).toEqual({ texto: '0,1', aproximado: false });
    expect(formatarNumeroDeMedida(12.4).texto).toBe('12');
    expect(formatarNumeroDeMedida(4.4)).toEqual({ texto: '4,4', aproximado: false });
  });

  it('um valor minúsculo não vira zero', () => {
    expect(formatarNumeroDeMedida(0.004).texto).toBe('0,1');
    expect(decomporNumero(0.004).tipo).toBe('decimal');
  });

  it('açúcar: 80 g dá cerca de 0,4 xícara (não ⅓)', () => {
    expect(caixas(80, 'g', 'açúcar refinado').xicara).toBe('≈ 0,4 xícara');
  });
});

describe('formatarMedida', () => {
  it('g e ml não usam fração e arredondam', () => {
    expect(formatarMedida(91, 'g', { aproximado: true })).toBe('≈ 91 g');
    expect(formatarMedida(2.55, 'ml')).toBe('≈ 2,6 ml');
    expect(formatarMedida(120, 'g')).toBe('120 g');
  });

  it('singular até 1 e plural acima', () => {
    expect(formatarMedida(1, 'xícara')).toBe('1 xícara');
    expect(formatarMedida(0.5, 'xícara')).toBe('½ xícara');
    expect(formatarMedida(1.5, 'xícara')).toBe('1½ xícaras');
  });
});

describe('formatarMedida: sem ≈ e plural', () => {
  it('semAproximacao tira o ≈, mesmo com o número arredondado ou vindo da densidade', () => {
    expect(formatarMedida(0.34, 'xícara')).toBe('≈ ⅓ xícara');
    expect(formatarMedida(0.34, 'xícara', { semAproximacao: true })).toBe('⅓ xícara');
    expect(formatarMedida(1, 'xícara', { aproximado: true, semAproximacao: true })).toBe('1 xícara');
  });

  it.each([
    [0.5, 'xícara', '½ xícara'],
    [1, 'xícara', '1 xícara'],
    [1.004, 'xícara', '≈ 1 xícara'],
    [1.5, 'xícara', '1½ xícaras'],
    [2, 'xícara', '2 xícaras'],
    [4, 'colher de sopa', '4 col. sopa'],
  ] as const)('%p %s fica "%s"', (valor, unidade, texto) => {
    expect(formatarMedida(valor, unidade)).toBe(texto);
  });
});
