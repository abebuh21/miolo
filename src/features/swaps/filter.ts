import { normalizarTexto } from '@/features/recipes/search';

import type { CategoriaTroca, Troca } from './types';

export type FiltroDeTrocas = {
  busca: string;
  /** `undefined` significa "Todas". */
  categoria?: CategoriaTroca;
};

const comparavel = (texto: string) => normalizarTexto(texto).replace(/\s+/g, ' ');

/** Procura no nome do ingrediente e no que dá para usar no lugar. Devolve em ordem alfabética. */
export function filtrarTrocas(trocas: readonly Troca[], { busca, categoria }: FiltroDeTrocas) {
  const termo = comparavel(busca);

  return trocas
    .filter(
      (item) =>
        (!categoria || item.categoria === categoria) &&
        [item.nome, ...item.trocas.map((opcao) => opcao.troca)].some((texto) =>
          comparavel(texto).includes(termo),
        ),
    )
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
}

/** As categorias dos dados, na ordem em que aparecem pela primeira vez. */
export function categoriasDasTrocas(trocas: readonly Troca[]): CategoriaTroca[] {
  return [...new Set(trocas.map((t) => t.categoria))];
}
