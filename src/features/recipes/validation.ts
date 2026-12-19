import { motivosParaNaoSubir } from './limites';
import { CATEGORIAS, NIVEIS, UNIDADES_INGREDIENTE, type NovaReceita } from './types';

export type ErroDeValidacao = {
  /** Caminho do campo, ex.: `titulo` ou `ingredientes.0.nome`. */
  campo: string;
  mensagem: string;
};

const vazio = (texto: string | null | undefined) => !texto?.trim();
const positivo = (valor: number) => Number.isFinite(valor) && valor > 0;
const inteiroPositivo = (valor: number) => Number.isInteger(valor) && valor > 0;

export function validarReceita(entrada: NovaReceita): ErroDeValidacao[] {
  const erros: ErroDeValidacao[] = [];
  const erro = (campo: string, mensagem: string) => erros.push({ campo, mensagem });

  if (vazio(entrada.titulo)) {
    erro('titulo', 'A receita está sem título, e é por ele que você a encontra. Digite um nome.');
  }

  if (!CATEGORIAS.includes(entrada.categoria)) {
    erro(
      'categoria',
      'Nenhum ícone foi escolhido, e é ele que define a categoria da receita. Escolha uma das categorias, como Pães, Bolos ou Sopas e caldos.',
    );
  }

  if (!positivo(entrada.rendimentoQtd)) {
    erro(
      'rendimentoQtd',
      'O rendimento está vazio ou não é maior que zero, e é a partir dele que o app recalcula tudo. Informe um número, como 8.',
    );
  }

  if (vazio(entrada.rendimentoUnidade)) {
    erro(
      'rendimentoUnidade',
      'Falta a unidade do rendimento, então o número fica sem sentido. Escreva, por exemplo, "pães" ou "fatias".',
    );
  }

  if (entrada.nivel != null && !NIVEIS.includes(entrada.nivel)) {
    erro('nivel', 'O nível não é reconhecido pelo app. Escolha Fácil, Médio ou Difícil.');
  }

  if (entrada.tempoTotalMin != null && !inteiroPositivo(entrada.tempoTotalMin)) {
    erro(
      'tempoTotalMin',
      'O tempo total precisa ser um número inteiro de minutos maior que zero. Corrija o valor ou deixe em branco.',
    );
  }

  if (!entrada.ingredientes?.length) {
    erro(
      'ingredientes',
      'A receita não tem ingredientes, e precisa de pelo menos 1. Adicione um ingrediente.',
    );
  }

  entrada.ingredientes?.forEach((ingrediente, i) => {
    const numero = i + 1;
    if (vazio(ingrediente.nome)) {
      erro(
        `ingredientes.${i}.nome`,
        `O ingrediente ${numero} está sem nome, então não dá para separá-lo na bancada. Digite o nome ou remova o item.`,
      );
    }
    if (ingrediente.quantidade !== null && !positivo(ingrediente.quantidade)) {
      erro(
        `ingredientes.${i}.quantidade`,
        `A quantidade do ingrediente ${numero} não é maior que zero, o que impede o cálculo. Corrija o número ou deixe em branco para "a gosto".`,
      );
    }
    if (!UNIDADES_INGREDIENTE.includes(ingrediente.unidade)) {
      erro(
        `ingredientes.${i}.unidade`,
        `A unidade do ingrediente ${numero} não é reconhecida pelo app. Escolha uma das opções da lista.`,
      );
    }
  });

  if (!entrada.passos?.length) {
    erro('passos', 'A receita não tem passos, e precisa de pelo menos 1. Adicione um passo.');
  }

  entrada.passos?.forEach((passo, i) => {
    const numero = i + 1;
    if (vazio(passo.titulo) && vazio(passo.instrucao)) {
      erro(
        `passos.${i}.instrucao`,
        `O passo ${numero} está em branco, então não há o que fazer nele. Escreva um título ou uma instrução, ou remova o passo.`,
      );
    }
    if (passo.duracaoSeg != null && !inteiroPositivo(passo.duracaoSeg)) {
      erro(
        `passos.${i}.duracaoSeg`,
        `A duração do passo ${numero} precisa ser um número inteiro de segundos maior que zero. Corrija o valor ou deixe sem timer.`,
      );
    }
  });

  // Por último: num campo com dois problemas, a tela mostra o primeiro.
  return [...erros, ...motivosParaNaoSubir(entrada)];
}
