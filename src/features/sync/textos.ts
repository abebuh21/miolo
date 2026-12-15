import type { EstadoDaSincronizacao } from './agendador';

const doisDigitos = (n: number) => String(n).padStart(2, '0');

export function textoDaSituacao(
  { situacao, ultima }: Pick<EstadoDaSincronizacao, 'situacao' | 'ultima'>,
  agora: Date,
): string {
  if (situacao === 'sincronizando') return 'Sincronizando...';
  if (situacao === 'semConexao') return 'Sem conexão. Tentaremos de novo.';
  if (situacao === 'erro') return 'Não foi possível sincronizar. Tentaremos de novo.';
  if (!ultima) return 'Ainda não sincronizado.';

  const data = new Date(ultima);
  const hora = `${doisDigitos(data.getHours())}:${doisDigitos(data.getMinutes())}`;
  if (data.toDateString() === agora.toDateString()) return `Sincronizado às ${hora}`;
  const dia = `${doisDigitos(data.getDate())}/${doisDigitos(data.getMonth() + 1)}`;
  return `Sincronizado em ${dia} às ${hora}`;
}

/** `neutra`: nada a comemorar nem a consertar (ciclo em andamento ou nenhum ainda). */
export function tomDaSituacao({
  situacao,
  ultima,
  foraDoLimite,
}: Pick<EstadoDaSincronizacao, 'situacao' | 'ultima' | 'foraDoLimite'>): 'boa' | 'ruim' | 'neutra' {
  if (situacao === 'erro' || situacao === 'semConexao' || foraDoLimite > 0) return 'ruim';
  return situacao === 'ociosa' && ultima ? 'boa' : 'neutra';
}

export const textoForaDoLimite = (total: number) =>
  total === 1
    ? '1 receita ficou só neste aparelho porque passa do limite de tamanho. Encurte o texto para sincronizar.'
    : `${total} receitas ficaram só neste aparelho porque passam do limite de tamanho. Encurte o texto para sincronizar.`;
