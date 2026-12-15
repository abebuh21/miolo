/**
 * @jest-environment node
 */
import type { DependenciasDoAuth } from '../auth-service';
import { criarAuthService } from '../criar-auth-service';

const NOMES = ['API_KEY', 'AUTH_DOMAIN', 'PROJECT_ID', 'APP_ID'].map(
  (nome) => `EXPO_PUBLIC_FIREBASE_${nome}`,
);
const antes = NOMES.map((nome) => process.env[nome]);

afterAll(() => {
  NOMES.forEach((nome, i) => {
    if (antes[i] === undefined) delete process.env[nome];
    else process.env[nome] = antes[i];
  });
});

// A escolha não toca em nenhuma dependência.
const criar = () => criarAuthService({} as DependenciasDoAuth);

it('sem configuração, a conta é local', () => {
  NOMES.forEach((nome) => delete process.env[nome]);

  expect(criar().recuperarSenha).toBeUndefined();
});

it('com configuração, a conta é na nuvem', () => {
  NOMES.forEach((nome) => (process.env[nome] = 'exemplo'));

  expect(criar().recuperarSenha).toBeDefined();
});
