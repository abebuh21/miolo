import {
  validarCadastro,
  validarConfirmacao,
  validarEmail,
  validarLogin,
  validarNome,
  validarSenha,
  validarTrocaDeSenha,
} from '../validation';

describe('nome', () => {
  it.each([
    ['', 'Escreva seu nome.'],
    ['  ', 'Escreva seu nome.'],
    ['A', 'O nome precisa ter pelo menos 2 letras.'],
    ['a'.repeat(61), 'O nome pode ter no máximo 60 caracteres.'],
  ])('rejeita %p', (nome, mensagem) => {
    expect(validarNome(nome)).toBe(mensagem);
  });

  it.each(['Al', 'Ana Maria', 'a'.repeat(60), '  Ana  '])('aceita %p', (nome) => {
    expect(validarNome(nome)).toBeNull();
  });
});

describe('e-mail', () => {
  it.each(['', 'ana', 'ana@', '@exemplo.com', 'ana@exemplo', 'ana @exemplo.com', 'a@b.c'])(
    'rejeita %p',
    (email) => {
      expect(validarEmail(email)).not.toBeNull();
    },
  );

  it.each(['ana@exemplo.com', ' Ana.Silva+miolo@mail.com.br '])('aceita %p', (email) => {
    expect(validarEmail(email)).toBeNull();
  });
});

describe('senha', () => {
  it('exige 8 caracteres', () => {
    expect(validarSenha('')).toBe('Crie uma senha.');
    expect(validarSenha('1234567')).toBe('A senha precisa ter pelo menos 8 caracteres.');
    expect(validarSenha('12345678')).toBeNull();
  });

  it('a confirmação precisa ser igual', () => {
    expect(validarConfirmacao('12345678', '')).not.toBeNull();
    expect(validarConfirmacao('12345678', '12345679')).toContain('não são iguais');
    expect(validarConfirmacao('12345678', '12345678')).toBeNull();
  });
});

describe('cadastro', () => {
  const valido = {
    nome: 'Ana',
    email: 'ana@exemplo.com',
    senha: 'senha-segura',
    confirmacao: 'senha-segura',
    aceitouTermos: true,
  };

  it('sem erros quando tudo está certo', () => {
    expect(validarCadastro(valido)).toEqual({});
  });

  it('devolve uma mensagem por campo com problema', () => {
    const erros = validarCadastro({
      nome: '',
      email: 'x',
      senha: '123',
      confirmacao: '321',
      aceitouTermos: false,
    });

    expect(Object.keys(erros).sort()).toEqual(['confirmacao', 'email', 'nome', 'senha', 'termos']);
  });
});

describe('login', () => {
  it('só confere o preenchimento', () => {
    expect(validarLogin({ email: '', senha: '' })).toEqual({
      email: 'Escreva seu e-mail.',
      senha: 'Escreva sua senha.',
    });
    expect(validarLogin({ email: 'qualquer coisa', senha: 'x' })).toEqual({});
  });
});

describe('troca de senha', () => {
  it('pede a atual, uma nova válida e diferente, e a confirmação', () => {
    expect(validarTrocaDeSenha({ senhaAtual: '', novaSenha: '', confirmacao: '' })).toHaveProperty(
      'senhaAtual',
    );
    expect(
      validarTrocaDeSenha({
        senhaAtual: 'abcdefgh',
        novaSenha: 'abcdefgh',
        confirmacao: 'abcdefgh',
      }),
    ).toEqual({ novaSenha: 'A nova senha precisa ser diferente da atual.' });
    expect(
      validarTrocaDeSenha({
        senhaAtual: 'abcdefgh',
        novaSenha: 'novasenha1',
        confirmacao: 'novasenha1',
      }),
    ).toEqual({});
  });
});
