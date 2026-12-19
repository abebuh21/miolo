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

/**
 * Contas locais e dono das receitas. `usuario_id = 0` é "sem conta": receitas criadas antes
 * de existir um usuário ficam assim até a primeira conta ser criada e adotá-las.
 * Receitas do catálogo salvas passam a ficar em `receitas_salvas`, uma linha por usuário.
 */
export const SCHEMA_V3 = `
CREATE TABLE usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  nome TEXT NOT NULL,
  email TEXT NOT NULL CHECK (email = lower(email)),
  senha_hash TEXT NOT NULL,
  sal TEXT NOT NULL,
  foto_uri TEXT,
  criado_em TEXT NOT NULL
);

CREATE UNIQUE INDEX idx_usuarios_email ON usuarios (email);

ALTER TABLE recipes ADD COLUMN usuario_id INTEGER NOT NULL DEFAULT 0;

CREATE INDEX idx_recipes_usuario_excluida ON recipes (usuario_id, excluida_em);

CREATE TABLE receitas_salvas (
  usuario_id INTEGER NOT NULL,
  receita_id INTEGER NOT NULL REFERENCES recipes (id) ON DELETE CASCADE,
  salva_em TEXT NOT NULL,
  PRIMARY KEY (usuario_id, receita_id)
);

INSERT INTO receitas_salvas (usuario_id, receita_id, salva_em)
  SELECT 0, id, salva_em FROM recipes WHERE origem = 'nativa' AND salva_em IS NOT NULL;

UPDATE recipes SET salva_em = NULL WHERE origem = 'nativa';
`;

/**
 * Base da conta na nuvem (issue #31): `uuid` identifica a receita criada pelo usuário em
 * qualquer aparelho (as do catálogo ficam sem) e `exclusoes_pendentes` guarda o que foi
 * apagado de vez, até a sincronização avisar a nuvem. As receitas antigas ganham `uuid` em
 * `migrations.ts`.
 */
export const SCHEMA_V4 = `
ALTER TABLE recipes ADD COLUMN uuid TEXT;

CREATE UNIQUE INDEX idx_recipes_uuid ON recipes (uuid) WHERE uuid IS NOT NULL;

CREATE TABLE exclusoes_pendentes (
  uuid TEXT PRIMARY KEY NOT NULL,
  usuario_id INTEGER NOT NULL,
  excluida_em TEXT NOT NULL
);

CREATE INDEX idx_exclusoes_usuario ON exclusoes_pendentes (usuario_id);
`;

/**
 * Conta na nuvem (issue #31): `firebase_uid` liga o usuário do aparelho ao do Firebase. O e-mail
 * continua único só entre as contas locais, porque a conta na nuvem não se liga sozinha a uma
 * conta local antiga de mesmo e-mail: as duas ficam lado a lado.
 */
export const SCHEMA_V5 = `
ALTER TABLE usuarios ADD COLUMN firebase_uid TEXT;

CREATE UNIQUE INDEX idx_usuarios_firebase_uid ON usuarios (firebase_uid)
  WHERE firebase_uid IS NOT NULL;

DROP INDEX idx_usuarios_email;
CREATE UNIQUE INDEX idx_usuarios_email ON usuarios (email) WHERE firebase_uid IS NULL;
`;

/**
 * Sincronização (issue #31): `enviada_em` é o `atualizada_em` da última vez que a receita foi
 * confirmada igual à da nuvem. Diferente dele, a receita ainda precisa subir.
 */
export const SCHEMA_V6 = `
ALTER TABLE recipes ADD COLUMN enviada_em TEXT;
`;

/**
 * Cinco categorias novas (issue #66). O SQLite não altera um CHECK, então `recipes` é recriada.
 * `ingredients`, `steps` e `receitas_salvas` apontam para ela com ON DELETE CASCADE, e apagar
 * a tabela antiga apagaria as linhas deles: por isso saem para tabelas temporárias e voltam
 * no fim, com os mesmos ids. Tudo roda na mesma transação da migração.
 */
export const SCHEMA_V7 = `
CREATE TABLE _recipes_antiga AS SELECT * FROM recipes;
CREATE TABLE _ingredients_antiga AS SELECT * FROM ingredients;
CREATE TABLE _steps_antiga AS SELECT * FROM steps;
CREATE TABLE _receitas_salvas_antiga AS SELECT * FROM receitas_salvas;

DELETE FROM ingredients;
DELETE FROM steps;
DELETE FROM receitas_salvas;
DROP TABLE recipes;

CREATE TABLE recipes (
  id INTEGER PRIMARY KEY NOT NULL,
  titulo TEXT NOT NULL,
  categoria TEXT NOT NULL CHECK (categoria IN (
    'paes', 'tortas', 'bolos', 'doces', 'fit', 'primeiros-passos', 'massas', 'salgados',
    'sopas', 'outros'
  )),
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
  slug TEXT,
  usuario_id INTEGER NOT NULL DEFAULT 0,
  uuid TEXT,
  enviada_em TEXT,
  CHECK (origem = 'usuario' OR excluida_em IS NULL)
);

CREATE INDEX idx_recipes_origem ON recipes (origem);
CREATE INDEX idx_recipes_categoria ON recipes (categoria);
CREATE INDEX idx_recipes_salva_em ON recipes (salva_em);
CREATE INDEX idx_recipes_excluida_em ON recipes (excluida_em);
CREATE UNIQUE INDEX idx_recipes_slug ON recipes (slug);
CREATE INDEX idx_recipes_usuario_excluida ON recipes (usuario_id, excluida_em);
CREATE UNIQUE INDEX idx_recipes_uuid ON recipes (uuid) WHERE uuid IS NOT NULL;

INSERT INTO recipes (id, titulo, categoria, icone, origem, nivel, tempo_total_min, rendimento_qtd,
    rendimento_unidade, video_url, salva_em, excluida_em, criada_em, atualizada_em, slug,
    usuario_id, uuid, enviada_em)
  SELECT id, titulo, categoria, icone, origem, nivel, tempo_total_min, rendimento_qtd,
    rendimento_unidade, video_url, salva_em, excluida_em, criada_em, atualizada_em, slug,
    usuario_id, uuid, enviada_em
  FROM _recipes_antiga;

INSERT INTO ingredients (id, receita_id, posicao, nome, quantidade, unidade, escala, substituto)
  SELECT id, receita_id, posicao, nome, quantidade, unidade, escala, substituto
  FROM _ingredients_antiga;

INSERT INTO steps (id, receita_id, posicao, titulo, instrucao, duracao_seg)
  SELECT id, receita_id, posicao, titulo, instrucao, duracao_seg FROM _steps_antiga;

INSERT INTO receitas_salvas (usuario_id, receita_id, salva_em)
  SELECT usuario_id, receita_id, salva_em FROM _receitas_salvas_antiga;

DROP TABLE _recipes_antiga;
DROP TABLE _ingredients_antiga;
DROP TABLE _steps_antiga;
DROP TABLE _receitas_salvas_antiga;
`;
