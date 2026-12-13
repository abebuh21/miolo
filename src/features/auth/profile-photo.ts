import { Directory, File, Paths } from 'expo-file-system';

import { registrarAviso } from '@/lib/log';

const PASTA = 'fotos-de-perfil';

/** Copia a imagem escolhida para a pasta do app; o caminho novo é o que vai para o banco. */
export function guardarFotoDePerfil(origem: string, usuarioId: number): string {
  const pasta = new Directory(Paths.document, PASTA);
  if (!pasta.exists) pasta.create({ intermediates: true });

  const extensao = /\.(jpe?g|png|webp|heic)(\?|$)/i.exec(origem)?.[1]?.toLowerCase() ?? 'jpg';
  const destino = new File(pasta, `usuario-${usuarioId}-${Date.now()}.${extensao}`);
  new File(origem).copy(destino);
  return destino.uri;
}

/** Apagar a foto é só limpeza: se o arquivo já não existe, não há o que fazer. */
export async function removerArquivo(uri: string): Promise<void> {
  try {
    const arquivo = new File(uri);
    if (arquivo.exists) arquivo.delete();
  } catch (erro) {
    registrarAviso('Não foi possível apagar a foto de perfil.', erro);
  }
}
