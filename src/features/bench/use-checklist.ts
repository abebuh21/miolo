import * as Haptics from 'expo-haptics';
import { useSyncExternalStore } from 'react';

import type { Ingrediente } from '@/features/recipes/types';

import { alternar, contarProgresso, limpar, type Marcados } from './checklist';

type Entrada = { assinatura: string; marcados: Marcados };

const NENHUM = limpar();

// TODO(persistencia): as marcações duram só enquanto o app está aberto. Dá para
// guardá-las no SQLite depois, numa tabela de ingredientes separados por receita.
const porReceita = new Map<number, Entrada>();
const ouvintes = new Set<() => void>();

function assinar(ouvinte: () => void) {
  ouvintes.add(ouvinte);
  return () => {
    ouvintes.delete(ouvinte);
  };
}

function guardar(receitaId: number, entrada: Entrada) {
  porReceita.set(receitaId, entrada);
  ouvintes.forEach((ouvinte) => ouvinte());
}

async function vibrar(marcando: boolean) {
  try {
    if (marcando) await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    else await Haptics.selectionAsync();
  } catch {
    // Simulador, web ou aparelho sem suporte.
  }
}

/** Zera as marcações de uma receita, por exemplo quando o preparo termina. */
export function limparMarcacoes(receitaId: number) {
  if (!porReceita.delete(receitaId)) return;
  ouvintes.forEach((ouvinte) => ouvinte());
}

export function useChecklist(receitaId: number, ingredientes: Ingrediente[]) {
  // Editar a receita regrava os ingredientes, e o banco pode reaproveitar os ids.
  const assinatura = JSON.stringify(ingredientes.map(({ id, nome }) => [id, nome]));

  const ler = () => {
    const entrada = porReceita.get(receitaId);
    return entrada?.assinatura === assinatura ? entrada.marcados : NENHUM;
  };
  const marcados = useSyncExternalStore(assinar, ler, ler);

  return {
    marcados,
    progresso: contarProgresso(marcados, ingredientes),
    alternar: (id: number) => {
      const atuais = ler();
      vibrar(!atuais.has(id));
      guardar(receitaId, { assinatura, marcados: alternar(atuais, id) });
    },
    limpar: () => guardar(receitaId, { assinatura, marcados: limpar() }),
  };
}
