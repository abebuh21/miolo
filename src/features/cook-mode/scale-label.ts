import { formatarMultiplicador } from '@/features/calculator/format-quantity';
import { fatorDeEscala } from '@/features/calculator/scale';
import { formatarRendimento } from '@/features/recipes/formatters';

type Entrada = {
  receita: { rendimentoQtd: number; rendimentoUnidade: string };
  quantidade: number;
};

/** "Receita ×2 · 16 pãezinhos" ou, na escala base, "Receita base · 8 pãezinhos". */
export function rotuloDeEscala({ receita, quantidade }: Entrada): string {
  const fator = fatorDeEscala(quantidade, receita.rendimentoQtd);
  const escala = fator === 1 ? 'base' : formatarMultiplicador(fator);
  return `Receita ${escala} · ${formatarRendimento(quantidade, receita.rendimentoUnidade)}`;
}
