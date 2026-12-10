import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { colors } from '@/theme';

export function DatabaseLoading() {
  return (
    <View style={styles.container}>
      <ActivityIndicator color={colors.morangoDoce} size="large" accessibilityLabel="Carregando" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.creme,
  },
});
