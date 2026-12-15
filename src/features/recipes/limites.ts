import type { NovaReceita } from './types';
import type { ErroDeValidacao } from './validation';

/**
 * Tamanhos máximos de uma receita, num lugar só. Os cinco primeiros repetem `firestore.rules`
 * (mude os dois juntos); os outros as regras não conferem, mas seguram o tamanho do documento.
 */
export const LIMITE_TITULO = 60;
export const LIMITE_UNIDADE_RENDIMENTO = 40;
export const LIMITE_LINK_VIDEO = 500;
export const LIMITE_INGREDIENTES = 100;
export const LIMITE_PASSOS = 100;
export const LIMITE_NOME_INGREDIENTE = 80;
export const LIMITE_SUBSTITUTO = 80;
export const LIMITE_TITULO_PASSO = 80;
export const LIMITE_INSTRUCAO_PASSO = 2000;

/**
 * O `maxLength` de um campo. Um texto antigo que já passa do limite não pode ser cortado: o
 * Android corta o que é maior que `maxLength` até quando é o app que preenche o campo.
 */
export const maximoDoCampo = (limite: number, valor: string) => Math.max(limite, valor.length);

/** O que passa dos limites, no formato de `validarReceita`. Vazio: a receita cabe. */
export function motivosParaNaoSubir(receita: NovaReceita): ErroDeValidacao[] {
  const erros: ErroDeValidacao[] = [];

  /** Mede o texto como ele é gravado, sem os espaços das pontas. */
  const texto = (
    campo: string,
    valor: string | null | undefined,
    limite: number,
    qual: string,
  ) => {
    if ((valor?.trim().length ?? 0) <= limite) return;
    erros.push({ campo, mensagem: `${qual} passa de ${limite} caracteres. Encurte o texto.` });
  };
  const lista = (campo: string, total: number, limite: number, itens: string) => {
    if (total <= limite) return;
    erros.push({
      campo,
      mensagem: `A receita tem ${total} ${itens}, e o máximo é ${limite}. Remova alguns.`,
    });
  };

  texto('titulo', receita.titulo, LIMITE_TITULO, 'O título');
  texto(
    'rendimentoUnidade',
    receita.rendimentoUnidade,
    LIMITE_UNIDADE_RENDIMENTO,
    'A unidade do rendimento',
  );
  texto('videoUrl', receita.videoUrl, LIMITE_LINK_VIDEO, 'O link do vídeo');

  lista('ingredientes', receita.ingredientes?.length ?? 0, LIMITE_INGREDIENTES, 'ingredientes');
  receita.ingredientes?.forEach((ingrediente, i) => {
    const item = `do ingrediente ${i + 1}`;
    texto(`ingredientes.${i}.nome`, ingrediente.nome, LIMITE_NOME_INGREDIENTE, `O nome ${item}`);
    texto(
      `ingredientes.${i}.substituto`,
      ingrediente.substituto,
      LIMITE_SUBSTITUTO,
      `O substituto ${item}`,
    );
  });

  lista('passos', receita.passos?.length ?? 0, LIMITE_PASSOS, 'passos');
  receita.passos?.forEach((passo, i) => {
    const item = `do passo ${i + 1}`;
    texto(`passos.${i}.titulo`, passo.titulo, LIMITE_TITULO_PASSO, `O título ${item}`);
    texto(`passos.${i}.instrucao`, passo.instrucao, LIMITE_INSTRUCAO_PASSO, `A instrução ${item}`);
  });

  return erros;
}

/**
 * Para a sincronização: não subir o que as regras recusariam ou o que incharia o documento.
 * Só confere tamanhos; o resto quem já gravou passou por `validarReceita`.
 */
export const receitaCabeNaNuvem = (receita: NovaReceita): boolean =>
  motivosParaNaoSubir(receita).length === 0;
