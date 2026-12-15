/**
 * Registrador do app. Em desenvolvimento imprime tudo. Em produção imprime só o contexto (um
 * texto fixo, escrito no código) e o nome/código do erro: nunca a mensagem, o objeto, o stack
 * ou dados de quem usa. Por isso o `contexto` não pode levar nada digitado pela pessoa.
 */
type Saida = 'error' | 'warn' | 'debug';

/** Nomes e códigos de erro são identificadores curtos; qualquer outra coisa fica de fora. */
const IDENTIFICADOR = /^(auth\/)?[\w.-]{1,60}$/;

function identificacao(erro: unknown): string[] {
  if (typeof erro !== 'object' || erro === null) return [];
  // `codigo` é o dos erros do app; `code`, o dos erros nativos do Expo e do Node.
  const { name, codigo, code } = erro as { name?: unknown; codigo?: unknown; code?: unknown };
  return [name, codigo ?? code].filter(
    (valor): valor is string => typeof valor === 'string' && IDENTIFICADOR.test(valor),
  );
}

function registrar(saida: Saida, contexto: string, erro: unknown): void {
  if (!__DEV__) console[saida](contexto, ...identificacao(erro));
  else if (erro === undefined) console[saida](contexto);
  else console[saida](contexto, erro);
}

/** Falha que não deveria acontecer. Em desenvolvimento, abre o aviso vermelho na tela. */
export const registrarErro = (contexto: string, erro?: unknown) =>
  registrar('error', contexto, erro);

/** Falha esperada, da qual o app se recupera. */
export const registrarAviso = (contexto: string, erro?: unknown) =>
  registrar('warn', contexto, erro);

/** Informação para investigar o app. */
export const registrarDebug = (contexto: string, erro?: unknown) =>
  registrar('debug', contexto, erro);
