import * as ImagePicker from 'expo-image-picker';

export type ResultadoDaFoto =
  { tipo: 'escolhida'; uri: string } | { tipo: 'cancelada' } | { tipo: 'sem-permissao' };

const OPCOES: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0.7,
};

/** A permissão só é pedida aqui, quando a pessoa toca em "Alterar foto" e escolhe a origem. */
export async function escolherFoto(origem: 'galeria' | 'camera'): Promise<ResultadoDaFoto> {
  const permissao =
    origem === 'galeria'
      ? await ImagePicker.requestMediaLibraryPermissionsAsync()
      : await ImagePicker.requestCameraPermissionsAsync();
  if (!permissao.granted) return { tipo: 'sem-permissao' };

  const resultado =
    origem === 'galeria'
      ? await ImagePicker.launchImageLibraryAsync(OPCOES)
      : await ImagePicker.launchCameraAsync(OPCOES);
  if (resultado.canceled || !resultado.assets[0]) return { tipo: 'cancelada' };
  return { tipo: 'escolhida', uri: resultado.assets[0].uri };
}
