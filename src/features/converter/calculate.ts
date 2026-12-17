import { converter, type ResultadoDaConversao } from '@/features/measures/convert';
import { formatarMedida, formatarNumeroDeMedida } from '@/features/measures/format';
import { descreverMedida } from '@/features/measures/spoken';
import type { UnidadeDeMedida } from '@/features/measures/units';

import { lerValorDigitado } from './parse-value';

export const TRACO = '—';
export const MENSAGEM_DE_VALOR_INVALIDO = 'Digite um valor maior que zero.';

export type IdDaCaixa = 'colher-de-sopa' | 'colher-de-cha' | 'xicara' | 'quarta';

export type Caixa = {
  id: IdDaCaixa;
  rotulo: string;
  valor: string;
};

export type VistaDoConversor = {
  /** Sempre as quatro, na ordem da tela. */
  caixas: Caixa[];
  /** Mensagem do campo de valor. */
  erro: string | null;
  /** Aviso sobre o ingrediente (sem densidade). */
  aviso: string | null;
  /** Texto único para o leitor de tela. */
  falado: string;
};

export type EntradaDaVista = {
  texto: string;
  unidade: UnidadeDeMedida;
  ingrediente: string;
};

function caixasVazias(rotuloDaQuarta: string): Caixa[] {
  return [
    { id: 'colher-de-sopa', rotulo: 'Colher de sopa', valor: TRACO },
    { id: 'colher-de-cha', rotulo: 'Colher de chá', valor: TRACO },
    { id: 'xicara', rotulo: 'Xícara', valor: TRACO },
    { id: 'quarta', rotulo: rotuloDaQuarta, valor: TRACO },
  ];
}

function juntar(partes: string[]): string {
  if (partes.length < 2) return partes.join('');
  return `${partes.slice(0, -1).join(', ')} e ${partes[partes.length - 1]}`;
}

/**
 * Tudo o que a tela mostra do conversor: as quatro caixas, a mensagem do campo e o texto falado.
 * Não depende de rota, aba nem componente, então a gaveta do Mão na massa usa a mesma conta.
 */
export function calcularVista({ texto, unidade, ingrediente }: EntradaDaVista): VistaDoConversor {
  const rotuloDaQuarta = unidade === 'g' ? 'Volume' : 'Peso';
  const sem = (resto: Partial<Omit<VistaDoConversor, 'caixas'>> = {}): VistaDoConversor => ({
    caixas: caixasVazias(rotuloDaQuarta),
    erro: null,
    aviso: null,
    falado: 'Sem resultado.',
    ...resto,
  });

  const digitado = lerValorDigitado(texto);
  if (digitado.tipo === 'vazio') return sem({ falado: 'Digite um valor para converter.' });
  if (digitado.tipo === 'invalido') return sem({ erro: MENSAGEM_DE_VALOR_INVALIDO });

  const nome = ingrediente.toLocaleLowerCase('pt-BR');
  const resultado: ResultadoDaConversao = converter({
    valor: digitado.valor,
    unidade,
    ingrediente,
  });

  switch (resultado.tipo) {
    case 'valor-invalido':
      return sem({ erro: MENSAGEM_DE_VALOR_INVALIDO });
    case 'fora-da-conversao':
      return sem();
    case 'sem-densidade': {
      const aviso = `Não sei o peso de ${nome}. Use ml, xícara ou colher.`;
      return sem({ aviso, falado: aviso });
    }
    case 'convertido': {
      const { colherDeSopa, colherDeCha, xicara, quarta, usouDensidade } = resultado;
      const numero = (valor: number) => {
        const { texto: escrito, aproximado } = formatarNumeroDeMedida(valor);
        return `${aproximado || usouDensidade ? '≈ ' : ''}${escrito}`;
      };

      const caixas: Caixa[] = [
        { id: 'colher-de-sopa', rotulo: 'Colher de sopa', valor: numero(colherDeSopa) },
        { id: 'colher-de-cha', rotulo: 'Colher de chá', valor: numero(colherDeCha) },
        { id: 'xicara', rotulo: 'Xícara', valor: numero(xicara) },
        {
          id: 'quarta',
          rotulo: rotuloDaQuarta,
          // A quarta caixa sempre passa pela densidade, por isso é sempre aproximada.
          valor: quarta ? formatarMedida(quarta.valor, quarta.unidade, { aproximado: true }) : TRACO,
        },
      ];

      const opcoes = { aproximado: usouDensidade };
      const equivalentes = [
        descreverMedida(colherDeSopa, 'colher de sopa', opcoes),
        descreverMedida(colherDeCha, 'colher de chá', opcoes),
        descreverMedida(xicara, 'xícara', opcoes),
        ...(quarta ? [descreverMedida(quarta.valor, quarta.unidade, { aproximado: true })] : []),
      ];
      const verbo = digitado.valor > 1 ? 'equivalem' : 'equivale';
      const falado = `${descreverMedida(digitado.valor, unidade)} de ${nome} ${verbo} a ${juntar(equivalentes)}.`;

      return { caixas, erro: null, aviso: null, falado };
    }
  }
}
