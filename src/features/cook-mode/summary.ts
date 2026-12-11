import { inicialMinuscula } from './text';
import { formatarNumero } from '@/features/calculator/format-quantity';
import { formatarTempoTotal } from '@/features/calculator/time';
import { flexionarUnidade } from '@/features/recipes/formatters';

type Entrada = {
  receita: {
    rendimentoUnidade: string;
    tempoTotalMin: number | null;
    passos: readonly unknown[];
  };
  quantidade: number;
  /** Quanto tempo o preparo levou, em segundos. Sem ele, vale o tempo cadastrado na receita. */
  duracaoSeg?: number | null;
};

export type ResumoDoPreparo = {
  rendimentoValor: string;
  rendimentoUnidade: string;
  passosConcluidos: string;
  /** Quanto tempo o preparo levou. `null` se não há como saber. */
  tempoTotal: string | null;
};

/** "menos de 1 min", "12 min", "1 h 05 min". */
export function formatarDuracaoDoPreparo(segundos: number): string {
  const minutos = Math.round(segundos / 60);
  return minutos < 1 ? 'menos de 1 min' : formatarTempoTotal(minutos);
}

export function montarResumo({ receita, quantidade, duracaoSeg }: Entrada): ResumoDoPreparo {
  const total = receita.passos.length;
  return {
    rendimentoValor: formatarNumero(quantidade),
    rendimentoUnidade: flexionarUnidade(quantidade, receita.rendimentoUnidade),
    passosConcluidos: `${total} de ${total}`,
    tempoTotal:
      duracaoSeg != null && duracaoSeg >= 0
        ? formatarDuracaoDoPreparo(duracaoSeg)
        : receita.tempoTotalMin
          ? formatarTempoTotal(receita.tempoTotalMin)
          : null,
  };
}

/** "Seu pão de leite macio saiu do forno. Bom apetite!" */
export function frasePronta(titulo: string): string {
  return `Seu ${inicialMinuscula(titulo)} saiu do forno. Bom apetite!`;
}
