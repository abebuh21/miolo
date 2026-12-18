import {
  adicionarIngrediente,
  adicionarPasso,
  campoDoIngrediente,
  campoDoPasso,
  deReceita,
  deSegundos,
  escreverNumero,
  formVazio,
  indiceDeDestino,
  lerNumero,
  moverPasso,
  mudarIngrediente,
  mudarPasso,
  paraEntrada,
  paraSegundos,
  removerIngrediente,
  removerPasso,
  temAlteracoes,
  validarFormulario,
  type FormReceita,
} from './form-state';
import { CATEGORIAS, type Receita } from './types';

function formPreenchido(): FormReceita {
  let form: FormReceita = {
    ...formVazio(),
    titulo: 'Brigadeiro da Tia',
    icone: 'doces',
    rendimentoQtd: '30',
    rendimentoUnidade: 'docinhos',
  };
  form = mudarIngrediente(form, form.ingredientes[0].chave, {
    nome: 'Leite condensado',
    quantidade: '1,5',
    unidade: 'xícara',
  });
  return mudarPasso(form, form.passos[0].chave, { titulo: 'Cozinhe', instrucao: 'Mexa.' });
}

const comPassos = (...titulos: string[]) => {
  let form = formVazio();
  while (form.passos.length < titulos.length) form = adicionarPasso(form);
  return { ...form, passos: form.passos.map((p, i) => ({ ...p, titulo: titulos[i] })) };
};

const titulos = (form: FormReceita) => form.passos.map((p) => p.titulo);

const receita: Receita = {
  id: 7,
  titulo: 'Pão da casa',
  categoria: 'paes',
  icone: 'paes',
  origem: 'usuario',
  nivel: 'medio',
  tempoTotalMin: 120,
  rendimentoQtd: 1.5,
  rendimentoUnidade: 'formas',
  videoUrl: null,
  salvaEm: '2026-01-01T00:00:00.000Z',
  excluidaEm: null,
  criadaEm: '2026-01-01T00:00:00.000Z',
  atualizadaEm: '2026-01-01T00:00:00.000Z',
  ingredientes: [
    {
      id: 1,
      posicao: 0,
      nome: 'Farinha',
      quantidade: 300,
      unidade: 'g',
      escala: true,
      substituto: null,
    },
    {
      id: 2,
      posicao: 1,
      nome: 'Sal',
      quantidade: null,
      unidade: 'pitada',
      escala: false,
      substituto: 'Sal marinho',
    },
  ],
  passos: [
    { id: 1, posicao: 0, titulo: 'Misture', instrucao: 'Tudo.', duracaoSeg: null },
    { id: 2, posicao: 1, titulo: 'Asse', instrucao: 'No forno.', duracaoSeg: 90 },
  ],
};

describe('lerNumero', () => {
  it.each([
    ['1,5', 1.5],
    ['1.5', 1.5],
    [' 8 ', 8],
    [',5', 0.5],
    ['0.250', 0.25],
    ['1.500', 1500],
    ['1.500,5', 1500.5],
  ])('lê "%s" como %s', (texto, esperado) => {
    expect(lerNumero(texto)).toBe(esperado);
  });

  it('trata campo vazio como ausente', () => {
    expect(lerNumero('')).toBeNull();
    expect(lerNumero('   ')).toBeNull();
  });

  it.each(['abc', '1,5,2', '-1', '1/2', '.'])('recusa "%s"', (texto) => {
    expect(lerNumero(texto)).toBeNaN();
  });

  it('escreve com vírgula', () => {
    expect(escreverNumero(1.5)).toBe('1,5');
    expect(escreverNumero(1500)).toBe('1500');
    expect(escreverNumero(null)).toBe('');
  });
});

describe('duração do passo', () => {
  it.each([
    ['10', '', 600],
    ['', '30', 30],
    ['1', '30', 90],
    ['0', '90', 90],
  ])('%s min e %s s viram %i segundos', (minutos, segundos, esperado) => {
    expect(paraSegundos(minutos, segundos)).toBe(esperado);
  });

  it('fica sem timer quando os campos estão vazios ou zerados', () => {
    expect(paraSegundos('', '')).toBeNull();
    expect(paraSegundos('0', '0')).toBeNull();
  });

  it('recusa o que não é número inteiro', () => {
    expect(paraSegundos('1,5', '')).toBeNaN();
    expect(paraSegundos('', 'x')).toBeNaN();
  });

  it('faz o caminho inverso', () => {
    expect(deSegundos(90)).toEqual({ minutos: '1', segundos: '30' });
    expect(deSegundos(600)).toEqual({ minutos: '10', segundos: '' });
    expect(deSegundos(45)).toEqual({ minutos: '', segundos: '45' });
    expect(deSegundos(null)).toEqual({ minutos: '', segundos: '' });
  });
});

describe('conversão', () => {
  it('começa com um ingrediente, que escala, e um passo', () => {
    const form = formVazio();
    expect(form.ingredientes).toHaveLength(1);
    expect(form.ingredientes[0].escala).toBe(true);
    expect(form.passos).toHaveLength(1);
  });

  it('monta a entrada do repositório com campos vazios como ausentes', () => {
    const entrada = paraEntrada({ ...formPreenchido(), videoUrl: '  ' });

    expect(entrada.videoUrl).toBeNull();
    expect(entrada.rendimentoQtd).toBe(30);
    expect(entrada.ingredientes[0]).toEqual({
      nome: 'Leite condensado',
      quantidade: 1.5,
      unidade: 'xícara',
      escala: true,
      substituto: null,
    });
    expect(entrada.passos[0].duracaoSeg).toBeNull();
  });

  it('volta de uma receita para o formulário e dela para a entrada sem perder nada', () => {
    const form = deReceita(receita);

    expect(form.rendimentoQtd).toBe('1,5');
    expect(form.ingredientes[1].quantidade).toBe('');
    expect(form.passos[1]).toMatchObject({ minutos: '1', segundos: '30' });
    expect(paraEntrada(form)).toEqual({
      titulo: receita.titulo,
      categoria: 'paes',
      rendimentoQtd: 1.5,
      rendimentoUnidade: 'formas',
      nivel: 'medio',
      tempoTotalMin: 120,
      videoUrl: null,
      ingredientes: receita.ingredientes.map(({ id, posicao, ...resto }) => resto),
      passos: receita.passos.map(({ id, posicao, ...resto }) => resto),
    });
  });

  it.each(CATEGORIAS)('usa o ícone "%s" como categoria (RN06)', (icone) => {
    expect(paraEntrada({ ...formPreenchido(), icone }).categoria).toBe(icone);
  });
});

describe('ingredientes e passos', () => {
  it('adiciona itens com chaves diferentes', () => {
    const form = adicionarPasso(adicionarIngrediente(formVazio()));
    expect(new Set(form.ingredientes.map((i) => i.chave)).size).toBe(2);
    expect(new Set(form.passos.map((p) => p.chave)).size).toBe(2);
  });

  it('remove um item quando há mais de um', () => {
    const form = adicionarIngrediente(formVazio());
    const { form: depois, noMinimo } = removerIngrediente(form, form.ingredientes[0].chave);

    expect(noMinimo).toBe(false);
    expect(depois.ingredientes).toEqual([form.ingredientes[1]]);
  });

  it('não remove o último ingrediente (RN07)', () => {
    const form = formVazio();
    expect(removerIngrediente(form, form.ingredientes[0].chave)).toEqual({
      form,
      noMinimo: true,
    });
  });

  it('não remove o último passo (RN07)', () => {
    const form = formVazio();
    expect(removerPasso(form, form.passos[0].chave)).toEqual({ form, noMinimo: true });
  });

  it('reordena os passos', () => {
    const form = comPassos('a', 'b', 'c');

    expect(titulos(moverPasso(form, 0, 2))).toEqual(['b', 'c', 'a']);
    expect(titulos(moverPasso(form, 2, 1))).toEqual(['a', 'c', 'b']);
  });

  it('ignora um movimento para fora da lista', () => {
    const form = comPassos('a', 'b');

    expect(moverPasso(form, 0, -1)).toBe(form);
    expect(moverPasso(form, 1, 2)).toBe(form);
  });
});

describe('indiceDeDestino', () => {
  const alturas = [100, 100, 100];

  it.each([
    [0, 10, 0],
    [0, 70, 1],
    [0, 180, 2],
    [0, 900, 2],
    [2, -10, 2],
    [2, -70, 1],
    [2, -900, 0],
    [1, 0, 1],
  ])('do índice %i, arrastando %i, cai no %i', (de, deslocamento, destino) => {
    expect(indiceDeDestino(alturas, de, deslocamento, 10)).toBe(destino);
  });
});

describe('temAlteracoes', () => {
  it('não acusa um formulário intocado', () => {
    const inicial = deReceita(receita);
    expect(temAlteracoes(inicial, inicial)).toBe(false);
    // Outra leitura gera outras chaves, com o mesmo conteúdo.
    expect(temAlteracoes(inicial, deReceita(receita))).toBe(false);
  });

  it('acusa mudança em um campo, na lista e na ordem', () => {
    const inicial = deReceita(receita);

    expect(temAlteracoes(inicial, { ...inicial, titulo: 'Outro' })).toBe(true);
    expect(temAlteracoes(inicial, adicionarIngrediente(inicial))).toBe(true);
    expect(temAlteracoes(inicial, moverPasso(inicial, 0, 1))).toBe(true);
  });

  it('volta a não acusar quando a mudança é desfeita', () => {
    const inicial = deReceita(receita);
    const mudado = { ...inicial, titulo: 'Outro' };

    expect(temAlteracoes(inicial, { ...mudado, titulo: inicial.titulo })).toBe(false);
  });
});

describe('validarFormulario', () => {
  it('aceita um formulário preenchido', () => {
    expect(validarFormulario(formPreenchido())).toMatchObject({ erros: {}, primeiroErro: null });
  });

  it('aponta cada campo obrigatório em branco', () => {
    const form = formVazio();
    const { erros, primeiroErro } = validarFormulario(form);

    expect(Object.keys(erros).sort()).toEqual(
      [
        'categoria',
        'titulo',
        'rendimentoQtd',
        'rendimentoUnidade',
        campoDoIngrediente(form.ingredientes[0].chave, 'nome'),
        campoDoPasso(form.passos[0].chave, 'instrucao'),
      ].sort(),
    );
    expect(primeiroErro).toBe('categoria');
  });

  it('liga o erro ao ingrediente certo', () => {
    let form = adicionarIngrediente(formPreenchido());
    const { chave } = form.ingredientes[1];
    form = mudarIngrediente(form, chave, { nome: 'Cacau', quantidade: 'muito' });

    const { erros, primeiroErro } = validarFormulario(form);

    expect(primeiroErro).toBe(campoDoIngrediente(chave, 'quantidade'));
    expect(Object.keys(erros)).toEqual([primeiroErro]);
  });

  it('mostra o erro de duração no campo dos minutos', () => {
    let form = formPreenchido();
    const { chave } = form.passos[0];
    form = mudarPasso(form, chave, { minutos: '1,5' });

    expect(validarFormulario(form).primeiroErro).toBe(campoDoPasso(chave, 'minutos'));
  });

  it('recusa rendimento zero', () => {
    const { erros } = validarFormulario({ ...formPreenchido(), rendimentoQtd: '0' });
    expect(erros.rendimentoQtd).toBeDefined();
  });

  describe('link do vídeo', () => {
    it.each(['', '   ', 'https://youtu.be/abc123', '  https://exemplo.com/video  ', 'http://exemplo.com'])(
      'aceita %p',
      (videoUrl) => {
        expect(validarFormulario({ ...formPreenchido(), videoUrl })).toMatchObject({
          erros: {},
          primeiroErro: null,
        });
      },
    );

    it.each([
      'youtube.com/watch?v=abc123',
      'javascript:alert(1)',
      'intent://scan/#Intent;end',
      'file:///etc/passwd',
      'https://youtu.be/abc 123',
      'veja https://youtu.be/abc123',
    ])('recusa %p, com a mensagem no campo do link, e impede salvar', (videoUrl) => {
      const { erros, primeiroErro } = validarFormulario({ ...formPreenchido(), videoUrl });

      expect(erros).toEqual({ videoUrl: 'O link do vídeo precisa começar com http:// ou https://.' });
      expect(primeiroErro).toBe('videoUrl');
    });

    it('o erro do link vem antes dos de baixo na tela', () => {
      const { primeiroErro } = validarFormulario({
        ...formPreenchido(),
        videoUrl: 'javascript:alert(1)',
        rendimentoQtd: '0',
      });

      expect(primeiroErro).toBe('videoUrl');
    });
  });
});
