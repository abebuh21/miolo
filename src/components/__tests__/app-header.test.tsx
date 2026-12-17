import { act } from 'react';
import { createRoot } from 'test-renderer';

import { AppHeader } from '../app-header';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));
jest.mock('@/components/brand', () => ({ LogoHorizontal: () => null }));

it('mostra o subtítulo e não tem mais o avatar do Perfil', async () => {
  const raiz = createRoot();
  await act(async () => raiz.render(<AppHeader />));
  const tela = raiz.container;

  expect(tela.queryAll((no) => no.props.children === 'Receitas para assar hoje').length).toBeGreaterThan(0);
  expect(
    tela.queryAll((no) => String(no.props.accessibilityLabel ?? '').startsWith('Perfil')),
  ).toHaveLength(0);
  expect(tela.queryAll((no) => no.props.accessibilityRole === 'button')).toHaveLength(0);
});
