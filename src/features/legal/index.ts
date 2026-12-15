/**
 * Fonte única dos Termos e da Política: as telas importam daqui, e as páginas de `docs/` são
 * geradas dos mesmos JSON (`npm run gerar:legal`). Mudou um texto: aumente `versao`.
 */
import meta from './meta.json';
import privacidade from './privacidade.json';
import termos from './termos.json';

export type SecaoLegal = { titulo: string; paragrafos: string[]; itens?: string[] };
export type DocumentoLegal = { titulo: string; descricao: string; secoes: SecaoLegal[] };

export const VERSAO = meta.versao;
export const DATA_DE_ATUALIZACAO = meta.dataDeAtualizacao;
export const EMAIL_DE_CONTATO = meta.emailDeContato;

export const DOCUMENTOS = {
  termos: { ...(termos as DocumentoLegal), url: meta.urlDosTermos },
  privacidade: { ...(privacidade as DocumentoLegal), url: meta.urlDaPolitica },
};

export type NomeDoDocumento = keyof typeof DOCUMENTOS;

const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

/** "2026-12-15" vira "15 de dezembro de 2026", sem passar por `Date` (e pelo fuso). */
export function dataPorExtenso(data: string): string {
  const [ano, mes, dia] = data.split('-').map(Number);
  return `${dia} de ${MESES[mes - 1]} de ${ano}`;
}

/** Em `meta`: a versão dos textos que a pessoa aceitou ao criar a conta. Só no aparelho. */
export const chaveDoAceite = (usuarioId: number) => `legal.aceite.${usuarioId}`;
