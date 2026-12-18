import {
  AVISO_RECEITA_INDISPONIVEL,
  AVISO_RECEITA_MUDOU,
  avancarPasso,
  avisoPorMudancaNaReceita,
  comTimer,
  duracaoDoPreparoSeg,
  iniciarPreparo,
  minimizar,
  passoAtual,
  progressoDoPreparo,
  registrarSemNotificacao,
  retomar,
  situacaoDoPreparo,
  voltarPasso,
  type EntradaDoPreparo,
} from '../active-state';
import { iniciar } from '../timer';

const entrada: EntradaDoPreparo = {
  receitaId: 7,
  titulo: 'Pão de leite macio',
  quantidade: '16',
  versaoDaReceita: '2026-01-01T10:00:00.000Z',
  passos: [
    { id: 1, titulo: 'Misture', duracaoSeg: null },
    { id: 2, titulo: 'Sove a massa', duracaoSeg: 600 },
    { id: 3, titulo: 'Asse', duracaoSeg: 1800 },
  ],
};

const AGORA = 1_000_000;

describe('iniciarPreparo', () => {
  it('começa no primeiro passo, aberto, com o instante de início', () => {
    const preparo = iniciarPreparo(entrada, AGORA);

    expect(preparo).toMatchObject({
      receitaId: 7,
      titulo: 'Pão de leite macio',
      quantidade: '16',
      indice: 0,
      iniciadoEm: AGORA,
      minimizado: false,
      notificacaoId: null,
      avisoSemNotificacaoNoPasso: null,
    });
    expect(preparo.passos).toBe(entrada.passos);
  });

  it('o timer vem do primeiro passo: sem duração, não há timer', () => {
    expect(iniciarPreparo(entrada, AGORA).timer).toBeNull();

    const comTempo = iniciarPreparo(
      { ...entrada, passos: [{ id: 9, titulo: 'Sove', duracaoSeg: 90 }] },
      AGORA,
    );
    expect(comTempo.timer).toMatchObject({ status: 'parado', duracaoMs: 90_000 });
  });
});

describe('situacaoDoPreparo', () => {
  it('sem preparo, com o da mesma receita e com o de outra', () => {
    const preparo = iniciarPreparo(entrada, AGORA);

    expect(situacaoDoPreparo(null, 7)).toBe('nenhum');
    expect(situacaoDoPreparo(preparo, 7)).toBe('mesma');
    expect(situacaoDoPreparo(preparo, 8)).toBe('outra');
  });
});

describe('avançar e voltar', () => {
  it('avança e cria o timer do passo novo, parado', () => {
    const { preparo, concluido } = avancarPasso(iniciarPreparo(entrada, AGORA));

    expect(concluido).toBe(false);
    expect(preparo.indice).toBe(1);
    expect(passoAtual(preparo)?.titulo).toBe('Sove a massa');
    expect(preparo.timer).toMatchObject({ status: 'parado', restanteMs: 600_000 });
  });

  it('descarta o timer rodando e o aviso agendado do passo anterior', () => {
    const noSegundo = avancarPasso(iniciarPreparo(entrada, AGORA)).preparo;
    const rodando = comTimer(noSegundo, iniciar(noSegundo.timer!, AGORA), 'aviso-1');
    expect(rodando.timer?.status).toBe('rodando');

    const { preparo } = avancarPasso(rodando);
    expect(preparo.indice).toBe(2);
    expect(preparo.timer).toMatchObject({ status: 'parado', restanteMs: 1_800_000 });
    expect(preparo.notificacaoId).toBeNull();
  });

  it('no último passo, avançar conclui e deixa o preparo como estava', () => {
    let preparo = iniciarPreparo(entrada, AGORA);
    preparo = avancarPasso(preparo).preparo;
    preparo = avancarPasso(preparo).preparo;

    const resultado = avancarPasso(preparo);
    expect(resultado.concluido).toBe(true);
    expect(resultado.preparo).toBe(preparo);
    expect(resultado.preparo.indice).toBe(2);
  });

  it('volta um passo e começa o timer dele parado; no primeiro, não faz nada', () => {
    const primeiro = iniciarPreparo(entrada, AGORA);
    expect(voltarPasso(primeiro)).toBe(primeiro);

    const segundo = avancarPasso(primeiro).preparo;
    const rodando = comTimer(segundo, iniciar(segundo.timer!, AGORA), 'aviso-1');
    const voltou = voltarPasso(rodando);
    expect(voltou.indice).toBe(0);
    expect(voltou.timer).toBeNull();
    expect(voltou.notificacaoId).toBeNull();
  });

  it('guarda o instante de início, a quantidade e a minimização ao mudar de passo', () => {
    const minimizado = minimizar(iniciarPreparo(entrada, AGORA));
    const { preparo } = avancarPasso(minimizado);

    expect(preparo).toMatchObject({ iniciadoEm: AGORA, quantidade: '16', minimizado: true });
  });
});

describe('minimizar e retomar', () => {
  it('minimizar e retomar só mexem na minimização, sem tocar no timer', () => {
    const segundo = avancarPasso(iniciarPreparo(entrada, AGORA)).preparo;
    const rodando = comTimer(segundo, iniciar(segundo.timer!, AGORA), 'aviso-1');

    const minimizado = minimizar(rodando);
    expect(minimizado).toMatchObject({ minimizado: true, indice: 1, notificacaoId: 'aviso-1' });
    expect(minimizado.timer).toBe(rodando.timer);

    const retomado = retomar(minimizado);
    expect(retomado.minimizado).toBe(false);
    expect(retomado.timer).toBe(rodando.timer);
  });

  it('repetir não cria um estado novo', () => {
    const aberto = iniciarPreparo(entrada, AGORA);
    expect(retomar(aberto)).toBe(aberto);

    const minimizado = minimizar(aberto);
    expect(minimizar(minimizado)).toBe(minimizado);
  });
});

describe('aviso de notificações desligadas', () => {
  it('aparece uma vez por preparo, no passo em que foi percebido', () => {
    const primeiro = registrarSemNotificacao(avancarPasso(iniciarPreparo(entrada, AGORA)).preparo);
    expect(primeiro.avisoSemNotificacaoNoPasso).toBe(1);

    const noTerceiro = avancarPasso(primeiro).preparo;
    expect(noTerceiro.avisoSemNotificacaoNoPasso).toBe(1);
    expect(registrarSemNotificacao(noTerceiro)).toBe(noTerceiro);
  });
});

describe('progresso e duração', () => {
  it('descreve o passo atual', () => {
    const preparo = avancarPasso(iniciarPreparo(entrada, AGORA)).preparo;
    expect(progressoDoPreparo(preparo)).toEqual({
      atual: 2,
      total: 3,
      ehPrimeiro: false,
      ehUltimo: false,
    });
  });

  it('conta os segundos desde o início, arredondando', () => {
    const preparo = iniciarPreparo(entrada, AGORA);
    expect(duracaoDoPreparoSeg(preparo, AGORA + 90_400)).toBe(90);
    expect(duracaoDoPreparoSeg(preparo, AGORA - 5_000)).toBe(0);
  });
});

describe('avisoPorMudancaNaReceita', () => {
  const preparo = iniciarPreparo(entrada, AGORA);
  const igual = { excluidaEm: null, atualizadaEm: entrada.versaoDaReceita };

  it('receita igual: sem aviso', () => {
    expect(avisoPorMudancaNaReceita(preparo, igual)).toBeNull();
  });

  it('receita editada: avisa que mudou', () => {
    expect(
      avisoPorMudancaNaReceita(preparo, { ...igual, atualizadaEm: '2026-02-01T10:00:00.000Z' }),
    ).toBe(AVISO_RECEITA_MUDOU);
  });

  it('receita na lixeira ou que não existe mais: avisa que não está disponível', () => {
    expect(
      avisoPorMudancaNaReceita(preparo, { ...igual, excluidaEm: '2026-02-01T10:00:00.000Z' }),
    ).toBe(AVISO_RECEITA_INDISPONIVEL);
    expect(avisoPorMudancaNaReceita(preparo, null)).toBe(AVISO_RECEITA_INDISPONIVEL);
  });
});
