import { act } from 'react';
import { createRoot } from 'test-renderer';

import { PADRAO_DO_CONVERSOR, useConversor } from '../use-converter';

type Estado = ReturnType<typeof useConversor>;

async function montar(opcoes?: Parameters<typeof useConversor>[0]) {
  const atual: { estado: Estado | null } = { estado: null };
  function Sonda() {
    atual.estado = useConversor(opcoes);
    return null;
  }
  const raiz = createRoot();
  await act(async () => raiz.render(<Sonda />));
  return atual as { estado: Estado };
}

describe('useConversor', () => {
  it('começa em óleo vegetal, 100 ml', async () => {
    const { estado } = await montar();

    expect(estado.ingrediente).toBe(PADRAO_DO_CONVERSOR.ingrediente);
    expect(estado.texto).toBe('100');
    expect(estado.unidade).toBe('ml');
    expect(estado.vista.caixas.map((c) => c.valor)).toEqual(['≈ 6⅔', '≈ 20', '≈ 0,4', '≈ 91 g']);
  });

  it('aceita ingrediente, valor e unidade iniciais', async () => {
    const { estado } = await montar({
      ingredienteInicial: 'Leite',
      valorInicial: '1',
      unidadeInicial: 'xícara',
    });

    expect(estado.ingrediente).toBe('Leite');
    expect(estado.vista.caixas[3].valor).toBe('≈ 240 g');
  });

  it('mudar o valor, a unidade e o ingrediente refaz a vista', async () => {
    const atual = await montar();

    await act(async () => atual.estado.setTexto('200'));
    expect(atual.estado.vista.caixas[0].valor).toBe('≈ 13⅓');

    await act(async () => atual.estado.setUnidade('g'));
    expect(atual.estado.vista.caixas[3].rotulo).toBe('Volume');

    await act(async () => atual.estado.setIngrediente('Leite'));
    expect(atual.estado.ingrediente).toBe('Leite');
    expect(atual.estado.texto).toBe('200');
    expect(atual.estado.unidade).toBe('g');
  });
  it('escolher o ingrediente põe a unidade em que ele costuma ser medido', async () => {
    const atual = await montar();

    await act(async () => atual.estado.escolherIngrediente('Farinha de trigo'));
    expect(atual.estado.unidade).toBe('g');

    await act(async () => atual.estado.escolherIngrediente('Leite'));
    expect(atual.estado.unidade).toBe('ml');
    expect(atual.estado.texto).toBe('100');
  });
});
