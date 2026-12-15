/**
 * Aviso de que a pessoa mudou algo que sobe para a nuvem. Sai dos repositórios, depois de
 * gravado, para nenhuma tela precisar lembrar. O que a sincronização grava não avisa.
 */
type Ouvinte = () => void;

const ouvintes = new Set<Ouvinte>();

export function avisarEdicaoLocal(): void {
  ouvintes.forEach((ouvinte) => ouvinte());
}

export function aoEditarLocalmente(ouvinte: Ouvinte): () => void {
  ouvintes.add(ouvinte);
  return () => {
    ouvintes.delete(ouvinte);
  };
}
