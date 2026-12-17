import { DENSIDADES } from '@/features/measures/densities';
import { buscarDensidade, normalizarNome } from '@/features/measures/find-density';

import { iconeDoIngrediente } from './ingredient-icon';

export type OpcaoDeIngrediente = {
  nome: string;
  /** Outros nomes que a busca também encontra. */
  apelidos: readonly string[];
};

/**
 * Os ingredientes que a escolha oferece, em ordem alfabética: os que têm densidade (sem ela não há
 * peso para mostrar) e ícone. Os que a tabela tem mas ainda não têm ícone entram quando o ganharem.
 */
export const INGREDIENTES_DO_CONVERSOR: readonly OpcaoDeIngrediente[] = DENSIDADES.filter(
  ({ nome }) => iconeDoIngrediente(nome) !== null,
)
  .map(({ nome, apelidos }) => ({ nome, apelidos }))
  .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

/** Procura no nome e nos apelidos, sem diferenciar acento nem maiúsculas. */
export function filtrarIngredientes(
  lista: readonly OpcaoDeIngrediente[],
  busca: string,
): OpcaoDeIngrediente[] {
  const termo = normalizarNome(busca);
  if (termo === '') return [...lista];
  return lista.filter(({ nome, apelidos }) =>
    [nome, ...apelidos].some((texto) => normalizarNome(texto).includes(termo)),
  );
}

/** "óleo vegetal" → "Óleo vegetal". */
export function nomeParaExibir(nome: string): string {
  const limpo = nome.trim();
  return limpo.charAt(0).toLocaleUpperCase('pt-BR') + limpo.slice(1);
}

/** Dois nomes que levam ao mesmo ingrediente ("óleo" e "Óleo vegetal"). */
export function mesmoIngrediente(a: string, b: string): boolean {
  if (normalizarNome(a) === normalizarNome(b)) return true;
  const densidadeA = buscarDensidade(a);
  return densidadeA !== null && densidadeA === buscarDensidade(b);
}
