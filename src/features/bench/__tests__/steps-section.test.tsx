import { act } from 'react';
import { createRoot, type TestInstance } from 'test-renderer';

import type { Passo } from '@/features/recipes/types';

import { StepsSection } from '../steps-section';

function passo(id: number, posicao: number, titulo: string, instrucao: string): Passo {
  return { id, posicao, titulo, instrucao, duracaoSeg: null };
}

const PASSOS = [
  passo(11, 2, 'Sove a massa', 'Sove por 10 minutos, até ficar lisa e soltar das mãos.'),
  passo(10, 1, 'Misture os secos', 'Misture a farinha, o açúcar, o sal e o fermento em uma tigela grande.'),
  passo(12, 3, 'Asse', 'Pincele leite e asse a 180 °C por 25 minutos, até dourar.'),
];

async function desenhar(passos: Passo[]) {
  const raiz = createRoot();
  await act(async () => raiz.render(<StepsSection passos={passos} />));
  return raiz.container;
}

const textos = (no: TestInstance) =>
  no.queryAll((n) => n.type === 'Text').map((n) => n.children.join(''));
const itens = (tela: TestInstance) => tela.queryAll((no) => no.props.role === 'listitem');

describe('StepsSection', () => {
  it('mostra o título como cabeçalho, a contagem e a dica', async () => {
    const tela = await desenhar(PASSOS);

    const cabecalho = tela.queryAll((no) => no.props.role === 'heading');
    expect(cabecalho.map((c) => c.children.join(''))).toEqual(['Modo de preparo']);
    expect(textos(tela)).toEqual(
      expect.arrayContaining([
        '3 passos',
        'Dê uma olhada antes de começar. Na hora, o Mão na massa guia você passo a passo.',
      ]),
    );
  });

  it('escreve "1 passo" no singular', async () => {
    const tela = await desenhar([PASSOS[0]]);

    expect(textos(tela)).toContain('1 passo');
    expect(textos(tela)).not.toContain('1 passos');
  });

  it('lista os passos na ordem de posição, com número, título e instrução', async () => {
    const tela = await desenhar(PASSOS);

    expect(itens(tela).map(textos)).toEqual([
      ['1', 'Misture os secos', 'Misture a farinha, o açúcar, o sal e o fermento em uma tigela grande.'],
      ['2', 'Sove a massa', 'Sove por 10 minutos, até ficar lisa e soltar das mãos.'],
      ['3', 'Asse', 'Pincele leite e asse a 180 °C por 25 minutos, até dourar.'],
    ]);
  });

  it('não muda a ordem da lista recebida', async () => {
    const recebida = [...PASSOS];
    await desenhar(recebida);

    expect(recebida.map((p) => p.id)).toEqual([11, 10, 12]);
  });

  it('é uma lista: um item por passo, lido como uma unidade, com o número escondido', async () => {
    const tela = await desenhar(PASSOS);

    expect(tela.queryAll((no) => no.props.role === 'list')).toHaveLength(1);
    expect(itens(tela).map((i) => i.props.accessibilityLabel)).toEqual([
      'Passo 1, Misture os secos. Misture a farinha, o açúcar, o sal e o fermento em uma tigela grande.',
      'Passo 2, Sove a massa. Sove por 10 minutos, até ficar lisa e soltar das mãos.',
      'Passo 3, Asse. Pincele leite e asse a 180 °C por 25 minutos, até dourar.',
    ]);
    for (const item of itens(tela)) {
      expect(item.props.accessible).toBe(true);
      expect(item.queryAll((no) => no.props['aria-hidden'] === true)).toHaveLength(1);
    }
  });

  it('não mostra duração nem timer: só número, título e instrução', async () => {
    const tela = await desenhar([{ ...PASSOS[0], duracaoSeg: 600 }]);

    expect(itens(tela).map(textos)).toEqual([
      ['1', 'Sove a massa', 'Sove por 10 minutos, até ficar lisa e soltar das mãos.'],
    ]);
  });

  it('sem passos não mostra nada, nem o título nem a dica', async () => {
    const tela = await desenhar([]);

    expect(textos(tela)).toEqual([]);
    expect(tela.queryAll((no) => no.props.role === 'heading')).toHaveLength(0);
  });
});
