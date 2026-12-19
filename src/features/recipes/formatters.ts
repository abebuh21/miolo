import type { Categoria, Nivel, Origem, ResumoReceita } from './types';

const NIVEIS: Record<Nivel, string> = { facil: 'Fácil', medio: 'Médio', dificil: 'Difícil' };

const CATEGORIAS: Record<Categoria, string> = {
  paes: 'Pães',
  tortas: 'Tortas',
  bolos: 'Bolos',
  doces: 'Doces',
  fit: 'Fit',
  'primeiros-passos': 'Primeiros passos',
  massas: 'Massas',
  salgados: 'Salgados',
  sopas: 'Sopas e caldos',
  outros: 'Outros',
};

/** Palavras comuns em rendimentos, como [singular, plural]. */
const FLEXOES: [string, string][] = [
  ['pão', 'pães'],
  ['pãozinho', 'pãezinhos'],
  ['unidade', 'unidades'],
  ['fatia', 'fatias'],
  ['porção', 'porções'],
  ['pedaço', 'pedaços'],
  ['forma', 'formas'],
  ['bolo', 'bolos'],
  ['bolinho', 'bolinhos'],
  ['torta', 'tortas'],
  ['pizza', 'pizzas'],
  ['biscoito', 'biscoitos'],
  ['cookie', 'cookies'],
  ['doce', 'doces'],
  ['docinho', 'docinhos'],
  ['brigadeiro', 'brigadeiros'],
  ['pote', 'potes'],
  ['copo', 'copos'],
  ['pequeno', 'pequenos'],
  ['pequena', 'pequenas'],
  ['médio', 'médios'],
  ['média', 'médias'],
  ['grande', 'grandes'],
];

/** O que vem depois destas palavras não muda: "2 formas de 24 cm". */
const PREPOSICOES = ['de', 'com', 'para', 'em'];

export function rotuloNivel(nivel: Nivel | null): string | null {
  return nivel ? NIVEIS[nivel] : null;
}

export function rotuloCategoria(categoria: Categoria): string {
  return CATEGORIAS[categoria];
}

export function rotuloOrigem(origem: Origem): string {
  return origem === 'nativa' ? 'Do catálogo' : 'Criada por você';
}

/**
 * Ajusta a unidade ao singular ou plural da quantidade.
 * A unidade é texto livre, então palavras desconhecidas ficam como foram digitadas.
 */
export function flexionarUnidade(quantidade: number, unidade: string): string {
  const coluna = quantidade < 2 ? 0 : 1;
  const palavras = unidade.trim().split(/\s+/);
  const fim = palavras.findIndex((p) => PREPOSICOES.includes(p.toLowerCase()));

  const ajustadas = palavras.map((palavra, i) => {
    if (fim !== -1 && i >= fim) return palavra;
    const par = FLEXOES.find((formas) => formas.includes(palavra.toLowerCase()));
    return par ? par[coluna] : palavra;
  });

  return ajustadas.join(' ');
}

/** Junta quantidade e unidade: "1 pão", "8 pães". */
export function formatarRendimento(quantidade: number, unidade: string): string {
  const numero = String(Math.round(quantidade * 100) / 100).replace('.', ',');
  return `${numero} ${flexionarUnidade(quantidade, unidade)}`;
}

/** Texto que o leitor de tela lê ao focar um card. */
export function descreverReceita(receita: ResumoReceita, incluirOrigem = false): string {
  return [
    receita.titulo,
    rotuloCategoria(receita.categoria),
    rotuloNivel(receita.nivel),
    `rende ${formatarRendimento(receita.rendimentoQtd, receita.rendimentoUnidade)}`,
    incluirOrigem ? rotuloOrigem(receita.origem) : null,
  ]
    .filter(Boolean)
    .join(', ');
}
