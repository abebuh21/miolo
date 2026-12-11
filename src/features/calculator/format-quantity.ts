import type { UnidadeIngrediente } from '@/features/recipes/types';

/** Compensa erros de ponto flutuante, para 9,95 arredondar para cima. */
const FOLGA = 1e-9;

function arredondar(valor: number, casas: number): number {
  const potencia = 10 ** casas;
  return Math.round(valor * potencia + FOLGA) / potencia;
}

/** Vírgula decimal, sem zeros sobrando: 1,5 e não 1,50. */
export function formatarNumero(valor: number, casas = 2): string {
  return String(arredondar(valor, casas)).replace('.', ',');
}

/** "×1", "×2", "×0,5". */
export function formatarMultiplicador(fator: number): string {
  return `×${formatarNumero(Math.max(fator, 0.01))}`;
}

function formatarPesoOuVolume(valor: number, unidade: 'g' | 'ml'): string {
  const arredondado = arredondar(valor, valor < 10 ? 1 : 0);
  if (arredondado >= 1000) {
    return `${formatarNumero(valor / 1000)} ${unidade === 'g' ? 'kg' : 'L'}`;
  }
  // Uma quantidade muito pequena não pode aparecer como zero.
  return `${formatarNumero(Math.max(arredondado, 0.1), 1)} ${unidade}`;
}

type Medida = 'xícara' | 'colher de sopa' | 'colher de chá';

const PLURAIS: Record<Medida, string> = {
  xícara: 'xícaras',
  'colher de sopa': 'colheres de sopa',
  'colher de chá': 'colheres de chá',
};

const QUARTOS = ['', '1/4', '1/2', '3/4'];

/** Arredonda para o quarto mais próximo e escreve em fração: "1 1/2 xícaras". */
function formatarMedida(valor: number, unidade: Medida): string {
  if (valor < 1 / 8 - FOLGA) return '1 pitada';

  const quartos = Math.round(valor * 4 + FOLGA);
  const inteiro = Math.floor(quartos / 4);
  const numero = [inteiro || '', QUARTOS[quartos % 4]].filter(Boolean).join(' ');
  return `${numero} ${quartos > 4 ? PLURAIS[unidade] : unidade}`;
}

function formatarPitadas(valor: number): string {
  const pitadas = Math.max(1, Math.ceil(valor - FOLGA));
  return `${pitadas} ${pitadas > 1 ? 'pitadas' : 'pitada'}`;
}

export function formatarQuantidade(
  quantidade: number | null,
  unidade: UnidadeIngrediente,
): string {
  if (quantidade === null) return 'a gosto';

  switch (unidade) {
    case 'g':
    case 'ml':
      return formatarPesoOuVolume(quantidade, unidade);
    case 'pitada':
      return formatarPitadas(quantidade);
    case 'un':
      return `${formatarNumero(Math.max(quantidade, 0.01))} un`;
    default:
      return formatarMedida(quantidade, unidade);
  }
}
