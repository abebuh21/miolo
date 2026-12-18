import { act } from 'react';
import { StyleSheet } from 'react-native';
import { createRoot, type TestInstance } from 'test-renderer';

import { colors, layout, typography } from '@/theme';

import { Chip } from '../chip';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

async function desenhar(props: Partial<React.ComponentProps<typeof Chip>> = {}) {
  const aoTocar = jest.fn();
  const raiz = createRoot();
  await act(async () =>
    raiz.render(<Chip rotulo="Gorduras" marcada={false} onPress={aoTocar} {...props} />),
  );
  const chip = raiz.container.queryAll((no) => no.props.onClick)[0];
  return { chip, aoTocar, container: raiz.container };
}

const estilo = (no: TestInstance) => StyleSheet.flatten(no.props.style);

describe('Chip', () => {
  it('tem 44 px de altura, 14 px nas laterais e 6 px entre o check e o texto', async () => {
    const { chip } = await desenhar();

    expect(estilo(chip)).toMatchObject({ height: 44, paddingHorizontal: 14, gap: 6 });
    expect(layout.touchTarget).toBe(44);
  });

  it('o texto é 15 ExtraBold', async () => {
    const { container } = await desenhar();
    const [texto] = container.queryAll((no) => no.type === 'Text');

    expect(StyleSheet.flatten(texto.props.style)).toMatchObject({
      fontFamily: typography.chip.fontFamily,
      fontSize: 15,
    });
  });

  it('marcado, avisa o leitor de tela e mostra o check; o estado não depende só dele', async () => {
    const { chip, container } = await desenhar({ marcada: true, papel: 'button' });

    expect(chip.props.accessibilityState).toMatchObject({ selected: true });
    expect(container.queryAll((no) => no.props['aria-hidden'] === true)).toHaveLength(1);
  });

  it('desmarcado, não mostra o check', async () => {
    const { container } = await desenhar();

    expect(container.queryAll((no) => no.props['aria-hidden'] === true)).toHaveLength(0);
  });

  it('o papel é de escolha única (radio) por padrão, com checked, ou de botão nos filtros', async () => {
    const radio = await desenhar({ marcada: true });
    const botao = await desenhar({ marcada: true, papel: 'button' });

    expect(radio.chip.props.role).toBe('radio');
    expect(radio.chip.props.accessibilityState.checked).toBe(true);
    expect(botao.chip.props.role).toBe('button');
    expect(botao.chip.props.accessibilityState.checked).toBeUndefined();
  });

  it('o padrão é o rosa claro do botão "+"; o tom doce usa o de contraste maior', async () => {
    const coral = await desenhar({ marcada: true });
    const doce = await desenhar({ marcada: true, tom: 'doce' });

    expect(estilo(coral.chip).backgroundColor).toBe(colors.morango);
    expect(estilo(doce.chip).backgroundColor).toBe(colors.morangoDoce);
  });

  it('o toque avisa', async () => {
    const { chip, aoTocar } = await desenhar();

    await act(async () => chip.props.onClick({}));
    expect(aoTocar).toHaveBeenCalledTimes(1);
  });
});
