import { LIMITE_INGREDIENTES, LIMITE_PASSOS } from './limites';
import {
  UNIDADES_INGREDIENTE,
  type Categoria,
  type Nivel,
  type NovaReceita,
  type Receita,
  type UnidadeIngrediente,
} from './types';
import { validarReceita } from './validation';
import { erroDoLinkDoVideo } from './video-link';

export type IngredienteForm = {
  /** Identifica o cartão na tela; não vai para o banco. */
  chave: string;
  nome: string;
  quantidade: string;
  unidade: UnidadeIngrediente;
  escala: boolean;
  substituto: string;
};

export type PassoForm = {
  chave: string;
  titulo: string;
  instrucao: string;
  minutos: string;
  segundos: string;
};

export type FormReceita = {
  titulo: string;
  /** RN06: o ícone escolhido é a categoria. `null` enquanto nada foi escolhido. */
  icone: Categoria | null;
  videoUrl: string;
  rendimentoQtd: string;
  rendimentoUnidade: string;
  /** Sem campo na tela; guardados para a edição não apagá-los. */
  nivel: Nivel | null;
  tempoTotalMin: number | null;
  ingredientes: IngredienteForm[];
  passos: PassoForm[];
};

/** Mensagem de erro de cada campo, na chave usada pela tela. */
export type ErrosDoForm = Partial<Record<string, string>>;

export const campoDoIngrediente = (chave: string, campo: keyof IngredienteForm) =>
  `ingrediente:${chave}:${campo}`;

export const campoDoPasso = (chave: string, campo: keyof PassoForm) => `passo:${chave}:${campo}`;

let ultimaChave = 0;
const novaChave = () => `item-${++ultimaChave}`;

export function ingredienteVazio(): IngredienteForm {
  return {
    chave: novaChave(),
    nome: '',
    quantidade: '',
    unidade: UNIDADES_INGREDIENTE[0],
    escala: true,
    substituto: '',
  };
}

export function passoVazio(): PassoForm {
  return { chave: novaChave(), titulo: '', instrucao: '', minutos: '', segundos: '' };
}

export function formVazio(): FormReceita {
  return {
    titulo: '',
    icone: null,
    videoUrl: '',
    rendimentoQtd: '',
    rendimentoUnidade: '',
    nivel: null,
    tempoTotalMin: null,
    ingredientes: [ingredienteVazio()],
    passos: [passoVazio()],
  };
}

/**
 * Lê um número como se escreve no Brasil: "1,5" e "1.5" valem um e meio, e "1.500" vale
 * mil e quinhentos. Vazio é `null`; o que não for número é `NaN`, para a validação recusar.
 */
export function lerNumero(texto: string): number | null {
  const limpo = texto.trim();
  if (!limpo) return null;
  if (/^[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(limpo)) {
    return Number(limpo.replace(/\./g, '').replace(',', '.'));
  }
  if (!/^(\d+([.,]\d*)?|[.,]\d+)$/.test(limpo)) return NaN;
  return Number(limpo.replace(',', '.'));
}

export function escreverNumero(valor: number | null): string {
  return valor === null ? '' : String(valor).replace('.', ',');
}

/** Os dois campos vazios, ou zerados, significam "sem timer". */
export function paraSegundos(minutos: string, segundos: string): number | null {
  const inteiro = (texto: string) => {
    const limpo = texto.trim();
    if (!limpo) return 0;
    return /^\d+$/.test(limpo) ? Number(limpo) : NaN;
  };
  const total = inteiro(minutos) * 60 + inteiro(segundos);
  return total === 0 ? null : total;
}

export function deSegundos(duracaoSeg: number | null): { minutos: string; segundos: string } {
  if (!duracaoSeg) return { minutos: '', segundos: '' };
  const minutos = Math.floor(duracaoSeg / 60);
  const segundos = duracaoSeg % 60;
  return {
    minutos: minutos ? String(minutos) : '',
    segundos: segundos ? String(segundos) : '',
  };
}

/** Serve tanto para `NovaReceita` quanto para `AtualizacaoReceita`, que têm os mesmos campos. */
export function paraEntrada(form: FormReceita): NovaReceita {
  return {
    titulo: form.titulo.trim(),
    // Sem ícone a categoria fica vazia, e é a validação que explica o que falta.
    categoria: form.icone ?? ('' as Categoria),
    rendimentoQtd: lerNumero(form.rendimentoQtd) ?? NaN,
    rendimentoUnidade: form.rendimentoUnidade.trim(),
    nivel: form.nivel,
    tempoTotalMin: form.tempoTotalMin,
    videoUrl: form.videoUrl.trim() || null,
    ingredientes: form.ingredientes.map((i) => ({
      nome: i.nome.trim(),
      quantidade: lerNumero(i.quantidade),
      unidade: i.unidade,
      escala: i.escala,
      substituto: i.substituto.trim() || null,
    })),
    passos: form.passos.map((p) => ({
      titulo: p.titulo.trim(),
      instrucao: p.instrucao.trim(),
      duracaoSeg: paraSegundos(p.minutos, p.segundos),
    })),
  };
}

export function deReceita(receita: Receita): FormReceita {
  return {
    titulo: receita.titulo,
    icone: receita.categoria,
    videoUrl: receita.videoUrl ?? '',
    rendimentoQtd: escreverNumero(receita.rendimentoQtd),
    rendimentoUnidade: receita.rendimentoUnidade,
    nivel: receita.nivel,
    tempoTotalMin: receita.tempoTotalMin,
    ingredientes: receita.ingredientes.map((i) => ({
      chave: novaChave(),
      nome: i.nome,
      quantidade: escreverNumero(i.quantidade),
      unidade: i.unidade,
      escala: i.escala,
      substituto: i.substituto ?? '',
    })),
    passos: receita.passos.map((p) => ({
      chave: novaChave(),
      titulo: p.titulo,
      instrucao: p.instrucao,
      ...deSegundos(p.duracaoSeg),
    })),
  };
}

export function adicionarIngrediente(form: FormReceita): FormReceita {
  if (form.ingredientes.length >= LIMITE_INGREDIENTES) return form;
  return { ...form, ingredientes: [...form.ingredientes, ingredienteVazio()] };
}

export function adicionarPasso(form: FormReceita): FormReceita {
  if (form.passos.length >= LIMITE_PASSOS) return form;
  return { ...form, passos: [...form.passos, passoVazio()] };
}

export type Remocao = {
  form: FormReceita;
  /** `true` quando nada foi removido porque só restava um item (RN07). */
  noMinimo: boolean;
};

export function removerIngrediente(form: FormReceita, chave: string): Remocao {
  if (form.ingredientes.length <= 1) return { form, noMinimo: true };
  const ingredientes = form.ingredientes.filter((i) => i.chave !== chave);
  return { form: { ...form, ingredientes }, noMinimo: false };
}

export function removerPasso(form: FormReceita, chave: string): Remocao {
  if (form.passos.length <= 1) return { form, noMinimo: true };
  const passos = form.passos.filter((p) => p.chave !== chave);
  return { form: { ...form, passos }, noMinimo: false };
}

export function mudarIngrediente(
  form: FormReceita,
  chave: string,
  mudanca: Partial<IngredienteForm>,
): FormReceita {
  return {
    ...form,
    ingredientes: form.ingredientes.map((i) => (i.chave === chave ? { ...i, ...mudanca } : i)),
  };
}

export function mudarPasso(
  form: FormReceita,
  chave: string,
  mudanca: Partial<PassoForm>,
): FormReceita {
  return {
    ...form,
    passos: form.passos.map((p) => (p.chave === chave ? { ...p, ...mudanca } : p)),
  };
}

/** Leva o passo da posição `de` para a posição `para`. Posições fora da lista não mudam nada. */
export function moverPasso(form: FormReceita, de: number, para: number): FormReceita {
  const fora = (i: number) => i < 0 || i >= form.passos.length;
  if (de === para || fora(de) || fora(para)) return form;

  const passos = [...form.passos];
  const [movido] = passos.splice(de, 1);
  passos.splice(para, 0, movido);
  return { ...form, passos };
}

/**
 * Posição em que o passo arrastado cairia. Ele troca de lugar com um vizinho quando a borda
 * que vai na frente passa do meio desse vizinho.
 */
export function indiceDeDestino(
  alturas: number[],
  de: number,
  deslocamento: number,
  espaco: number,
): number {
  const topos: number[] = [];
  alturas.reduce((topo, altura) => {
    topos.push(topo);
    return topo + altura + espaco;
  }, 0);

  const topo = topos[de] + deslocamento;
  const base = topo + alturas[de];
  const meio = (i: number) => topos[i] + alturas[i] / 2;

  let destino = de;
  if (deslocamento > 0) {
    while (destino + 1 < alturas.length && base > meio(destino + 1)) destino++;
  } else {
    while (destino > 0 && topo < meio(destino - 1)) destino--;
  }
  return destino;
}

function conteudo(form: FormReceita) {
  return JSON.stringify({
    ...form,
    ingredientes: form.ingredientes.map((i) => ({ ...i, chave: undefined })),
    passos: form.passos.map((p) => ({ ...p, chave: undefined })),
  });
}

export function temAlteracoes(inicial: FormReceita, atual: FormReceita): boolean {
  return conteudo(inicial) !== conteudo(atual);
}

/** Campos na ordem em que aparecem na tela. */
export function ordemDosCampos(form: FormReceita): string[] {
  return [
    'categoria',
    'titulo',
    'videoUrl',
    'rendimentoQtd',
    'rendimentoUnidade',
    'ingredientes',
    ...form.ingredientes.flatMap((i) =>
      (['nome', 'quantidade', 'unidade', 'substituto'] as const).map((campo) =>
        campoDoIngrediente(i.chave, campo),
      ),
    ),
    'passos',
    ...form.passos.flatMap((p) =>
      (['titulo', 'instrucao', 'minutos', 'segundos'] as const).map((campo) =>
        campoDoPasso(p.chave, campo),
      ),
    ),
  ];
}

/** Troca o caminho por posição de `validarReceita` pela chave do campo na tela. */
function campoNaTela(form: FormReceita, caminho: string): string {
  const [lista, posicao, campo] = caminho.split('.');
  if (campo === undefined) {
    return caminho === 'categoria' ? 'categoria' : lista;
  }
  const indice = Number(posicao);
  if (lista === 'ingredientes') {
    return campoDoIngrediente(form.ingredientes[indice].chave, campo as keyof IngredienteForm);
  }
  // A tela não tem um campo "duração": o erro aparece nos minutos.
  const noPasso = campo === 'duracaoSeg' ? 'minutos' : (campo as keyof PassoForm);
  return campoDoPasso(form.passos[indice].chave, noPasso);
}

export type ResultadoDaValidacao = {
  entrada: NovaReceita;
  erros: ErrosDoForm;
  /** Primeiro campo com erro, de cima para baixo. `null` se está tudo certo. */
  primeiroErro: string | null;
};

export function validarFormulario(form: FormReceita): ResultadoDaValidacao {
  const entrada = paraEntrada(form);
  const erros: ErrosDoForm = {};
  // Só o formulário recusa o link; `validarReceita` também vale para a nuvem, onde um link ruim não
  // pode derrubar a receita inteira.
  const erroDoLink = erroDoLinkDoVideo(entrada.videoUrl);
  if (erroDoLink) erros.videoUrl = erroDoLink;
  for (const { campo, mensagem } of validarReceita(entrada)) {
    erros[campoNaTela(form, campo)] ??= mensagem;
  }
  const primeiroErro = ordemDosCampos(form).find((campo) => erros[campo]) ?? null;
  return { entrada, erros, primeiroErro };
}
