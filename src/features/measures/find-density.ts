import { DENSIDADES, type EntradaDeDensidade } from './densities';

/** Minúsculas, sem acento e com um espaço só entre as palavras. */
export function normalizarNome(nome: string): string {
  return nome
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/** Palavras que só descrevem o estado do ingrediente e não mudam a densidade do que está na tabela. */
const ESTADOS = new Set(['gelado', 'gelada', 'morno', 'morna', 'derretido', 'derretida', 'fresco', 'fresca']);
const AMBIENTE = ' em temperatura ambiente';

function indice(): Map<string, EntradaDeDensidade> {
  const mapa = new Map<string, EntradaDeDensidade>();
  for (const entrada of DENSIDADES) {
    for (const nome of [entrada.nome, ...entrada.apelidos]) mapa.set(normalizarNome(nome), entrada);
  }
  return mapa;
}

const INDICE = indice();

function candidatos(nome: string): string[] {
  const base = normalizarNome(nome).replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  const lista = [base];
  const semAmbiente = base.endsWith(AMBIENTE) ? base.slice(0, -AMBIENTE.length) : base;
  lista.push(semAmbiente);
  const palavras = semAmbiente.split(' ');
  while (palavras.length > 1 && ESTADOS.has(palavras[palavras.length - 1])) {
    palavras.pop();
    lista.push(palavras.join(' '));
  }
  return lista;
}

/**
 * Procura o ingrediente pelo nome digitado, ignorando caixa, acento, o que vem entre parênteses
 * ("Açúcar (calda)") e o estado do ingrediente ("manteiga gelada"). Só aceita o nome inteiro ou um
 * apelido: "leite condensado" não vira "leite". Sem correspondência, devolve `null`.
 */
export function buscarDensidade(nome: string): EntradaDeDensidade | null {
  for (const candidato of candidatos(nome)) {
    const achado = INDICE.get(candidato);
    if (achado) return achado;
  }
  return null;
}
