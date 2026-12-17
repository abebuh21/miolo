/**
 * Densidade (g/ml) dos ingredientes, para passar de peso a volume e de volume a peso.
 *
 * FONTES
 * - `prototipo`: valor fixado no protótipo do Figma (fluxo G), a partir de "1 xícara (240 ml)
 *   equivale a" e dos exemplos do conversor: farinha de trigo 120 g, açúcar refinado 180 g,
 *   manteiga 200 g e leite 240 g por xícara; óleo (100 ml ≈ 91 g); fermento (10 g ≈ 15 ml).
 * - `king-arthur`: tabela de pesos "Ingredient Weight Chart", da King Arthur Baking
 *   (https://www.kingarthurbaking.com/learn/ingredient-weight-chart, consultada em 17/12/2026).
 *   A tabela dá gramas por medida americana; a densidade é gramas ÷ ml, com 1 xícara americana
 *   = 236,588 ml, 1 colher de sopa = 14,787 ml e 1 colher de chá = 4,929 ml. É uma fonte
 *   estrangeira de um fabricante, não a tabela brasileira (TACO/IBGE): a fonte definitiva e a
 *   licença ainda estão a definir (issue #45).
 *
 * Nenhum valor foi pesado numa balança: todos estão com `conferido: false`. Quem pesar troca
 * para `true`. Ingrediente que não está aqui fica "sem densidade" de propósito, em vez de
 * receber um valor sem fonte.
 *
 * Divergências conhecidas entre as fontes (por isso a conferência importa): pela King Arthur o
 * açúcar granulado daria 0,837 g/ml (198 g por xícara americana), o óleo 0,837 e o leite 0,96.
 * Os valores do protótipo foram mantidos como estão.
 */
export type FonteDaDensidade = 'prototipo' | 'king-arthur' | 'definicao';

export type EntradaDeDensidade = {
  /** Nome de referência, em minúsculas e sem acento nas buscas. */
  nome: string;
  /** Outros nomes que levam ao mesmo ingrediente. */
  apelidos: readonly string[];
  /** g por ml. */
  densidade: number;
  fonte: FonteDaDensidade;
  /** `true` só depois de alguém pesar o ingrediente numa balança. */
  conferido: boolean;
};

export const DENSIDADES: readonly EntradaDeDensidade[] = [
  // Protótipo
  { nome: 'farinha de trigo', apelidos: ['farinha'], densidade: 0.5, fonte: 'prototipo', conferido: false },
  { nome: 'açúcar refinado', apelidos: ['açúcar', 'açúcar cristal'], densidade: 0.75, fonte: 'prototipo', conferido: false },
  { nome: 'manteiga', apelidos: [], densidade: 0.833, fonte: 'prototipo', conferido: false },
  { nome: 'leite', apelidos: ['leite integral'], densidade: 1, fonte: 'prototipo', conferido: false },
  { nome: 'óleo vegetal', apelidos: ['óleo'], densidade: 0.91, fonte: 'prototipo', conferido: false },
  { nome: 'fermento biológico seco', apelidos: ['fermento biológico'], densidade: 0.667, fonte: 'prototipo', conferido: false },
  // King Arthur
  { nome: 'sal', apelidos: ['sal refinado', 'sal de cozinha'], densidade: 1.217, fonte: 'king-arthur', conferido: false },
  { nome: 'fermento químico', apelidos: ['fermento em pó'], densidade: 0.812, fonte: 'king-arthur', conferido: false },
  { nome: 'bicarbonato de sódio', apelidos: ['bicarbonato'], densidade: 1.217, fonte: 'king-arthur', conferido: false },
  { nome: 'leite em pó', apelidos: ['leite em pó integral'], densidade: 0.423, fonte: 'king-arthur', conferido: false },
  { nome: 'amido de milho', apelidos: ['maisena'], densidade: 0.473, fonte: 'king-arthur', conferido: false },
  { nome: 'cacau em pó', apelidos: ['cacau'], densidade: 0.355, fonte: 'king-arthur', conferido: false },
  { nome: 'açúcar de confeiteiro', apelidos: ['açúcar impalpável'], densidade: 0.478, fonte: 'king-arthur', conferido: false },
  { nome: 'açúcar mascavo', apelidos: [], densidade: 0.9, fonte: 'king-arthur', conferido: false },
  { nome: 'mel', apelidos: [], densidade: 1.42, fonte: 'king-arthur', conferido: false },
  { nome: 'iogurte', apelidos: [], densidade: 0.959, fonte: 'king-arthur', conferido: false },
  { nome: 'cream cheese', apelidos: [], densidade: 0.959, fonte: 'king-arthur', conferido: false },
  { nome: 'aveia', apelidos: ['aveia em flocos'], densidade: 0.376, fonte: 'king-arthur', conferido: false },
  { nome: 'farinha integral', apelidos: ['farinha de trigo integral'], densidade: 0.478, fonte: 'king-arthur', conferido: false },
  { nome: 'gotas de chocolate', apelidos: [], densidade: 0.719, fonte: 'king-arthur', conferido: false },
  { nome: 'queijo parmesão ralado', apelidos: ['parmesão ralado', 'parmesão'], densidade: 0.423, fonte: 'king-arthur', conferido: false },
  { nome: 'azeite', apelidos: ['azeite de oliva'], densidade: 0.845, fonte: 'king-arthur', conferido: false },
  { nome: 'banha', apelidos: [], densidade: 0.955, fonte: 'king-arthur', conferido: false },
  { nome: 'gordura vegetal', apelidos: [], densidade: 0.778, fonte: 'king-arthur', conferido: false },
  { nome: 'linhaça', apelidos: [], densidade: 0.592, fonte: 'king-arthur', conferido: false },
  // King Arthur, para os ingredientes do catálogo que ainda não tinham densidade. A linha da tabela
  // nem sempre é o produto brasileiro: fubá = "Cornmeal (whole)", leite condensado = "Sweetened
  // condensed milk" (¼ xícara = 78 g), creme de leite = "Cream (heavy cream, light cream, or half &
  // half)", chocolate meio amargo = "Chocolate (chopped)", batata amassada = "Mashed potatoes",
  // queijo ralado = "Cheese (grated cheddar, jack, mozzarella, or Swiss)".
  { nome: 'fubá', apelidos: ['fubá de milho', 'fubá mimoso'], densidade: 0.583, fonte: 'king-arthur', conferido: false },
  { nome: 'leite condensado', apelidos: [], densidade: 1.319, fonte: 'king-arthur', conferido: false },
  { nome: 'creme de leite', apelidos: ['creme de leite fresco'], densidade: 0.959, fonte: 'king-arthur', conferido: false },
  { nome: 'chocolate meio amargo', apelidos: ['chocolate picado'], densidade: 0.719, fonte: 'king-arthur', conferido: false },
  { nome: 'batata cozida e amassada', apelidos: ['purê de batata'], densidade: 0.9, fonte: 'king-arthur', conferido: false },
  { nome: 'queijo ralado', apelidos: ['queijo gruyère ou muçarela ralado', 'muçarela ralada'], densidade: 0.478, fonte: 'king-arthur', conferido: false },
  { nome: 'cenoura ralada', apelidos: [], densidade: 0.418, fonte: 'king-arthur', conferido: false },
  // Definição do litro: 1 ml de água pesa 1 g.
  { nome: 'água', apelidos: [], densidade: 1, fonte: 'definicao', conferido: false },
];
