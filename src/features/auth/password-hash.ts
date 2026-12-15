import { registrarDebug } from '@/lib/log';

/**
 * A senha nunca é guardada: só o resultado de SHA-256 repetido muitas vezes sobre
 * `sal + senha`, com um sal aleatório por usuário. É uma proteção de conveniência para uma
 * conta local, não uma defesa forte (ver docs/conta.md). O SHA-256 e o sorteio ficam
 * em `CriptoDoAparelho` para os testes poderem trocá-los.
 */
export type CriptoDoAparelho = {
  sha256: (dados: Uint8Array) => Promise<Uint8Array>;
  bytesAleatorios: (quantidade: number) => Uint8Array;
  /** Só no aparelho: em desenvolvimento, registra quanto levou cada conta de senha. */
  medirTempo?: boolean;
};

/** Iterações dos hashes novos. Quem entra com um hash mais fraco ganha um novo no login. */
export const ITERACOES_ATUAIS = 10_000;
/** Acima disso o hash guardado vale como inválido, para um banco adulterado não travar o app. */
export const MAX_ITERACOES = 100_000;
/** No lugar do hash, nas contas da nuvem. Não é um hash, então nenhuma senha confere com ele. */
export const SENHA_NA_NUVEM = 'nuvem';
const BYTES_DO_SAL = 16;
const PREFIXO = 'sha256';

const paraHex = (bytes: Uint8Array) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

function deHex(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}

const juntar = (a: Uint8Array, b: Uint8Array) => {
  const saida = new Uint8Array(a.length + b.length);
  saida.set(a);
  saida.set(b, a.length);
  return saida;
};

async function derivar(
  senha: string,
  sal: string,
  iteracoes: number,
  cripto: CriptoDoAparelho,
): Promise<string> {
  const salEmBytes = deHex(sal);
  let resumo = await cripto.sha256(juntar(salEmBytes, new TextEncoder().encode(senha)));
  for (let i = 1; i < iteracoes; i++) {
    resumo = await cripto.sha256(juntar(resumo, salEmBytes));
  }
  return `${PREFIXO}$${iteracoes}$${paraHex(resumo)}`;
}

/** `derivar`, com o tempo no registro quando se está calibrando as iterações num aparelho. */
async function derivarMedindo(
  operacao: 'criarCredencial' | 'conferirSenha',
  senha: string,
  sal: string,
  iteracoes: number,
  cripto: CriptoDoAparelho,
): Promise<string> {
  if (!__DEV__ || !cripto.medirTempo) return derivar(senha, sal, iteracoes, cripto);

  const inicio = Date.now();
  const hash = await derivar(senha, sal, iteracoes, cripto);
  registrarDebug(`${operacao} (${iteracoes} iterações): ${Date.now() - inicio} ms`);
  return hash;
}

/** Iterações de um hash guardado, ou `null` se o valor não serve. */
function iteracoesDe(senhaHash: string): number | null {
  const [prefixo, texto] = senhaHash.split('$');
  const iteracoes = Number(texto);
  const valida = Number.isInteger(iteracoes) && iteracoes >= 1 && iteracoes <= MAX_ITERACOES;
  return prefixo === PREFIXO && valida ? iteracoes : null;
}

export function precisaDeNovoHash(senhaHash: string): boolean {
  const iteracoes = iteracoesDe(senhaHash);
  return iteracoes !== null && iteracoes < ITERACOES_ATUAIS;
}

export type Credencial = { senhaHash: string; sal: string };

export async function criarCredencial(
  senha: string,
  cripto: CriptoDoAparelho,
): Promise<Credencial> {
  const sal = paraHex(cripto.bytesAleatorios(BYTES_DO_SAL));
  return {
    sal,
    senhaHash: await derivarMedindo('criarCredencial', senha, sal, ITERACOES_ATUAIS, cripto),
  };
}

/** Compara sem parar no primeiro caractere diferente. */
function iguais(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diferenca = 0;
  for (let i = 0; i < a.length; i++) diferenca |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diferenca === 0;
}

export async function conferirSenha(
  senha: string,
  credencial: Credencial,
  cripto: CriptoDoAparelho,
): Promise<boolean> {
  const iteracoes = iteracoesDe(credencial.senhaHash);
  if (iteracoes === null) return false;
  const hash = await derivarMedindo('conferirSenha', senha, credencial.sal, iteracoes, cripto);
  return iguais(hash, credencial.senhaHash);
}
