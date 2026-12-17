import { calcularVista, MENSAGEM_DE_VALOR_INVALIDO, TRACO } from '../calculate';

const valores = (vista: ReturnType<typeof calcularVista>) => vista.caixas.map((c) => c.valor);
const rotulos = (vista: ReturnType<typeof calcularVista>) => vista.caixas.map((c) => c.rotulo);

describe('calcularVista', () => {
  it('100 ml de óleo vegetal bate com o protótipo', () => {
    const vista = calcularVista({ texto: '100', unidade: 'ml', ingrediente: 'Óleo vegetal' });

    expect(rotulos(vista)).toEqual(['Colher de sopa', 'Colher de chá', 'Xícara', 'Peso']);
    expect(valores(vista)).toEqual(['≈ 6⅔', '≈ 20', '≈ 0,4', '≈ 91 g']);
    expect(vista.erro).toBeNull();
    expect(vista.aviso).toBeNull();
  });

  it('entrada em gramas mostra Volume na quarta caixa', () => {
    const vista = calcularVista({
      texto: '10',
      unidade: 'g',
      ingrediente: 'Fermento biológico seco',
    });

    expect(rotulos(vista)[3]).toBe('Volume');
    expect(vista.caixas[3].valor).toMatch(/^≈ \d+ ml$/);
  });

  it('aceita a vírgula decimal', () => {
    const virgula = calcularVista({ texto: '2,5', unidade: 'xícara', ingrediente: 'leite' });
    const ponto = calcularVista({ texto: '2.5', unidade: 'xícara', ingrediente: 'leite' });

    expect(virgula).toEqual(ponto);
    expect(virgula.erro).toBeNull();
  });

  it('campo vazio: traços e nenhuma mensagem de erro', () => {
    const vista = calcularVista({ texto: '', unidade: 'ml', ingrediente: 'Óleo vegetal' });

    expect(valores(vista)).toEqual([TRACO, TRACO, TRACO, TRACO]);
    expect(vista.erro).toBeNull();
  });

  it.each(['0', '-3', 'abc'])('"%s": traços e a mensagem do campo', (texto) => {
    const vista = calcularVista({ texto, unidade: 'ml', ingrediente: 'Óleo vegetal' });

    expect(valores(vista)).toEqual([TRACO, TRACO, TRACO, TRACO]);
    expect(vista.erro).toBe(MENSAGEM_DE_VALOR_INVALIDO);
  });

  it('peso de um ingrediente sem densidade avisa e deixa traços', () => {
    const vista = calcularVista({ texto: '50', unidade: 'g', ingrediente: 'Pimenta' });

    expect(valores(vista)).toEqual([TRACO, TRACO, TRACO, TRACO]);
    expect(vista.aviso).toBe('Não sei o peso de pimenta. Use ml, xícara ou colher.');
    expect(vista.erro).toBeNull();
  });

  it('volume de um ingrediente sem densidade converte e deixa o peso em traço, sem "≈"', () => {
    const vista = calcularVista({ texto: '240', unidade: 'ml', ingrediente: 'Pimenta' });

    expect(valores(vista)).toEqual(['16', '48', '1', TRACO]);
    expect(vista.aviso).toBeNull();
  });

  it('o texto falado junta as quatro medidas numa frase só', () => {
    const { falado } = calcularVista({ texto: '100', unidade: 'ml', ingrediente: 'Óleo vegetal' });

    expect(falado).toMatch(/^cem mililitros de óleo vegetal equivalem a cerca de seis colheres de sopa e dois terços, /);
    expect(falado).toContain('colheres de chá');
    expect(falado).toContain('gramas');
    expect(falado.endsWith('.')).toBe(true);
  });

  it('o texto falado de um valor só usa o verbo no singular', () => {
    const { falado } = calcularVista({ texto: '1', unidade: 'xícara', ingrediente: 'leite' });

    expect(falado).toMatch(/^uma xícara de leite equivale a /);
  });
});
