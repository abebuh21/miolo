import { inicialMinuscula } from './text';

const NOMES_NA_FRASE = 3;

export type ItensFaltantes = {
  titulo: string;
  mensagem: string;
};

function listar(nomes: readonly string[], restantes: number): string {
  if (restantes > 0) return `${nomes.join(', ')} e mais ${restantes}`;
  if (nomes.length < 2) return nomes.join('');
  return `${nomes.slice(0, -1).join(', ')} e ${nomes[nomes.length - 1]}`;
}

/** Avisa o que ainda não foi separado. `null` quando está tudo marcado, ou não há ingredientes. */
export function resumirFaltantes(
  ingredientes: readonly { id: number; nome: string }[],
  marcados: ReadonlySet<number>,
): ItensFaltantes | null {
  const faltantes = ingredientes.filter(({ id }) => !marcados.has(id));
  if (faltantes.length === 0) return null;

  const total = ingredientes.length;
  const faltam = faltantes.length;
  const nomes = faltantes.slice(0, NOMES_NA_FRASE).map(({ nome }) => inicialMinuscula(nome));
  const verbo = faltam === 1 ? 'falta' : 'faltam';

  return {
    titulo: faltam === 1 ? 'Falta 1 ingrediente' : `Faltam ${faltam} ingredientes`,
    mensagem: `Você separou ${total - faltam} de ${total}. Ainda ${verbo} ${listar(nomes, faltam - nomes.length)}.`,
  };
}
