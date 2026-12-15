import { lerConfiguracao, nuvemDisponivel } from '../config';

const COMPLETA = {
  EXPO_PUBLIC_FIREBASE_API_KEY: 'chave-de-exemplo',
  EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN: 'exemplo.firebaseapp.com',
  EXPO_PUBLIC_FIREBASE_PROJECT_ID: 'exemplo',
  EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET: 'exemplo.appspot.com',
  EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: '000000000000',
  EXPO_PUBLIC_FIREBASE_APP_ID: '1:000000000000:web:exemplo',
};

const OBRIGATORIAS = ['API_KEY', 'AUTH_DOMAIN', 'PROJECT_ID', 'APP_ID'];

describe('lerConfiguracao', () => {
  it('lê a configuração completa', () => {
    expect(lerConfiguracao(COMPLETA)).toEqual({
      apiKey: 'chave-de-exemplo',
      authDomain: 'exemplo.firebaseapp.com',
      projectId: 'exemplo',
      storageBucket: 'exemplo.appspot.com',
      messagingSenderId: '000000000000',
      appId: '1:000000000000:web:exemplo',
    });
  });

  it.each(OBRIGATORIAS)('sem %s não há configuração', (nome) => {
    const chave = `EXPO_PUBLIC_FIREBASE_${nome}`;

    expect(lerConfiguracao({ ...COMPLETA, [chave]: undefined })).toBeNull();
    expect(lerConfiguracao({ ...COMPLETA, [chave]: '' })).toBeNull();
    expect(lerConfiguracao({ ...COMPLETA, [chave]: '   ' })).toBeNull();
  });

  it('os campos opcionais podem faltar', () => {
    const configuracao = lerConfiguracao({
      ...COMPLETA,
      EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET: undefined,
      EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: ' ',
    });

    expect(configuracao).toMatchObject({ projectId: 'exemplo' });
    expect(configuracao?.storageBucket).toBeUndefined();
    expect(configuracao?.messagingSenderId).toBeUndefined();
  });

  it('tira os espaços em volta dos valores', () => {
    expect(
      lerConfiguracao({ ...COMPLETA, EXPO_PUBLIC_FIREBASE_PROJECT_ID: '  exemplo \n' }),
    ).toMatchObject({ projectId: 'exemplo' });
  });

  it('ambiente vazio', () => {
    expect(lerConfiguracao({})).toBeNull();
  });
});

describe('nuvemDisponivel', () => {
  const original = { ...process.env };

  beforeEach(() => {
    for (const nome of Object.keys(COMPLETA)) delete process.env[nome];
  });

  afterAll(() => {
    process.env = original;
  });

  it('é falso sem as variáveis', () => {
    expect(nuvemDisponivel()).toBe(false);
  });

  it('é verdadeiro com elas', () => {
    Object.assign(process.env, COMPLETA);

    expect(nuvemDisponivel()).toBe(true);
  });
});
