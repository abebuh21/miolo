/**
 * SQL de cada versão do banco. Uma migração publicada não deve ser editada:
 * crie a próxima (ver docs/banco-de-dados.md).
 */
export const SCHEMA_V1 = `
CREATE TABLE recipes (
  id INTEGER PRIMARY KEY NOT NULL,
  titulo TEXT NOT NULL,
  categoria TEXT NOT NULL CHECK (categoria IN ('paes', 'tortas', 'bolos', 'doces', 'outros')),
  icone TEXT NOT NULL,
  origem TEXT NOT NULL CHECK (origem IN ('nativa', 'usuario')),
  nivel TEXT CHECK (nivel IN ('facil', 'medio', 'dificil')),
  tempo_total_min INTEGER,
  rendimento_qtd REAL NOT NULL CHECK (rendimento_qtd > 0),
  rendimento_unidade TEXT NOT NULL,
  video_url TEXT,
  salva_em TEXT,
  excluida_em TEXT,
  criada_em TEXT NOT NULL,
  atualizada_em TEXT NOT NULL,
  CHECK (origem = 'usuario' OR excluida_em IS NULL)
);

CREATE INDEX idx_recipes_origem ON recipes (origem);
CREATE INDEX idx_recipes_categoria ON recipes (categoria);
CREATE INDEX idx_recipes_salva_em ON recipes (salva_em);
CREATE INDEX idx_recipes_excluida_em ON recipes (excluida_em);

CREATE TABLE ingredients (
  id INTEGER PRIMARY KEY NOT NULL,
  receita_id INTEGER NOT NULL REFERENCES recipes (id) ON DELETE CASCADE,
  posicao INTEGER NOT NULL,
  nome TEXT NOT NULL,
  quantidade REAL,
  unidade TEXT NOT NULL,
  escala INTEGER NOT NULL DEFAULT 1 CHECK (escala IN (0, 1)),
  substituto TEXT
);

CREATE INDEX idx_ingredients_receita ON ingredients (receita_id, posicao);

CREATE TABLE steps (
  id INTEGER PRIMARY KEY NOT NULL,
  receita_id INTEGER NOT NULL REFERENCES recipes (id) ON DELETE CASCADE,
  posicao INTEGER NOT NULL,
  titulo TEXT NOT NULL,
  instrucao TEXT NOT NULL,
  duracao_seg INTEGER
);

CREATE INDEX idx_steps_receita ON steps (receita_id, posicao);
`;

/** Catálogo nativo: `slug` identifica cada receita entre versões; `meta` guarda a versão carregada. */
export const SCHEMA_V2 = `
ALTER TABLE recipes ADD COLUMN slug TEXT;

CREATE UNIQUE INDEX idx_recipes_slug ON recipes (slug);

CREATE TABLE meta (
  chave TEXT PRIMARY KEY,
  valor TEXT
);
`;
