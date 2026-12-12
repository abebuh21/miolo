import { Image } from 'expo-image';
import { User } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, typography } from '@/theme';

const SIZE = 44;
const BORDER = 3;

type AvatarProps = {
  nome?: string | null;
  fotoUri?: string | null;
  tamanho?: number;
};

/** Foto de perfil; sem foto, a inicial do nome; sem conta, um bonequinho. */
export function AvatarPlaceholder({ nome, fotoUri, tamanho = SIZE }: AvatarProps) {
  const inicial = nome?.trim().charAt(0).toUpperCase();
  const caixa = {
    width: tamanho,
    height: tamanho,
    borderRadius: radius.full,
    borderWidth: tamanho > SIZE ? BORDER + 1 : BORDER,
  };

  return (
    <View style={[styles.avatar, caixa]}>
      {fotoUri ? (
        <Image source={{ uri: fotoUri }} style={styles.foto} accessibilityIgnoresInvertColors />
      ) : inicial ? (
        <Text
          style={[styles.initial, tamanho > SIZE && { fontSize: tamanho * 0.45 }]}
          allowFontScaling={false}>
          {inicial}
        </Text>
      ) : (
        <User size={tamanho * 0.5} strokeWidth={2.5} color={colors.morangoDoce} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: colors.morangoClaro,
    borderColor: colors.papel,
  },
  foto: {
    width: '100%',
    height: '100%',
  },
  initial: {
    ...typography.avatarInitial,
    color: colors.morangoDoce,
  },
});
