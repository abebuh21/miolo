import {
  DATA_DE_ATUALIZACAO,
  DOCUMENTOS,
  EMAIL_DE_CONTATO,
  VERSAO,
  dataPorExtenso,
} from '..';

const textoDe = ({ secoes }: (typeof DOCUMENTOS)['privacidade']) =>
  secoes.flatMap((s) => [s.titulo, ...s.paragrafos, ...(s.itens ?? [])]).join('\n');

const numeros = ({ secoes }: (typeof DOCUMENTOS)['privacidade']) =>
  secoes.map((s) => Number.parseInt(s.titulo, 10));

const ate = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

describe.each(Object.entries(DOCUMENTOS))('%s', (_, documento) => {
  it('tem título e conteúdo em cada seção', () => {
    expect(documento.secoes.length).toBeGreaterThan(0);
    for (const secao of documento.secoes) {
      expect(secao.titulo.trim()).not.toBe('');
      const conteudo = [...secao.paragrafos, ...(secao.itens ?? [])];
      expect(conteudo.length).toBeGreaterThan(0);
      for (const texto of conteudo) expect(texto.trim()).not.toBe('');
    }
  });

  it('não deixa marcador para trás', () => {
    expect(JSON.stringify(documento)).not.toMatch(/SEU_EMAIL_AQUI|\{\{|TODO|XXX/);
  });

  it('só cita o e-mail de contato', () => {
    const emails = textoDe(documento).match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) ?? [];
    for (const email of emails) expect(email).toBe(EMAIL_DE_CONTATO);
  });
});

// Uma seção perdida ao colar ou editar não pode passar despercebida.
it.each([
  ['termos', 11],
  ['privacidade', 13],
] as const)('%s tem as seções 1 a %i', (nome, total) => {
  expect(numeros(DOCUMENTOS[nome])).toEqual(ate(total));
});

it('tem versão, data e e-mail no formato esperado', () => {
  expect(VERSAO).toMatch(/^\d+\.\d+$/);
  expect(DATA_DE_ATUALIZACAO).toMatch(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/);
  expect(EMAIL_DE_CONTATO).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/);
  expect(dataPorExtenso('2026-12-15')).toBe('15 de dezembro de 2026');
});

// Acompanha "O que sai do aparelho" de docs/nuvem.md.
it.each([
  'e-mail',
  'senha',
  'nome',
  'receitas que você criou',
  'excluídas de vez',
  'receitas do catálogo que você salvou',
  'A foto de perfil nunca é enviada',
])('a Política fala de "%s"', (trecho) => {
  expect(textoDe(DOCUMENTOS.privacidade)).toContain(trecho);
});
