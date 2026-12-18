import { act } from 'react';
import { StyleSheet } from 'react-native';
import { createRoot, type TestInstance } from 'test-renderer';

import { calcularVista } from '../calculate';
import { OptionChip } from '../option-chip';
import { QuantityCard } from '../quantity-card';
import { ResultCard } from '../result-card';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View />;
  return { __esModule: true, default: Vazio, Defs: Vazio, LinearGradient: Vazio, Rect: Vazio, Stop: Vazio };
});

const VISTA = calcularVista({ texto: '10', unidade: 'g', ingrediente: 'Fermento biológico seco' });

const textos = (no: TestInstance) =>
  no.queryAll((n) => n.type === 'Text').map((n) => n.children.join(''));
const estiloDaRaiz = (tela: TestInstance) => StyleSheet.flatten((tela.children[0] as TestInstance).props.style);

async function desenhar(elemento: React.ReactElement) {
  const raiz = createRoot();
  await act(async () => raiz.render(elemento));
  return raiz.container;
}

const campo = (plano?: boolean) => (
  <QuantityCard texto="10" onChangeText={() => {}} unidade="g" onSelecionarUnidade={() => {}} plano={plano} />
);

describe('QuantityCard e ResultCard planos', () => {
  it('por padrão têm o cartão: margem interna, borda e fundo', async () => {
    expect(estiloDaRaiz(await desenhar(campo()))).toMatchObject({ padding: 20, borderWidth: 1 });
    expect(estiloDaRaiz(await desenhar(<ResultCard vista={VISTA} />))).toMatchObject({
      padding: 20,
      borderWidth: 1,
    });
  });

  it('planos, ficam sem margem, borda e fundo, para caber numa folha que já é de papel', async () => {
    expect(estiloDaRaiz(await desenhar(campo(true)))).toMatchObject({
      padding: 0,
      borderWidth: 0,
      backgroundColor: 'transparent',
    });
    expect(estiloDaRaiz(await desenhar(<ResultCard vista={VISTA} plano />))).toMatchObject({
      padding: 0,
      borderWidth: 0,
    });
  });

  it('o resultado plano não repete o título, mas mantém as quatro caixas e a frase falada', async () => {
    const tela = await desenhar(<ResultCard vista={VISTA} plano />);

    expect(textos(tela)).not.toContain('EQUIVALE A');
    expect(textos(tela).filter((t) => t.startsWith('≈'))).toHaveLength(4);
    expect(
      tela.queryAll((no) => no.props.accessibilityLiveRegion === 'polite')[0].props.accessibilityLabel,
    ).toBe(VISTA.falado);
  });
});

describe('OptionChip', () => {
  it('é uma opção com nome falado, e só o marcado ganha o check e o estado "selecionado"', async () => {
    const aoTocar = jest.fn();
    const tela = await desenhar(
      <>
        <OptionChip rotulo="Açúcar" falado="Açúcar" marcada={false} onPress={aoTocar} />
        <OptionChip rotulo="Sal" falado="Sal da receita" marcada onPress={aoTocar} />
      </>,
    );
    const [um, dois] = tela.queryAll((no) => no.props.role === 'radio');

    expect(um.props.accessibilityState).toMatchObject({ selected: false, checked: false });
    expect(dois.props.accessibilityState).toMatchObject({ selected: true, checked: true });
    expect(dois.props.accessibilityLabel).toBe('Sal da receita');
    expect(um.queryAll((n) => n.props['aria-hidden'] === true)).toHaveLength(0);
    expect(dois.queryAll((n) => n.props['aria-hidden'] === true)).toHaveLength(1);

    await act(async () => um.props.onClick({}));
    expect(aoTocar).toHaveBeenCalledTimes(1);
  });

  it('tem 44 de altura e 14 de margem lateral', async () => {
    const tela = await desenhar(<OptionChip rotulo="g" falado="gramas" marcada={false} onPress={() => {}} />);
    const chip = tela.queryAll((no) => no.props.role === 'radio')[0];

    expect(StyleSheet.flatten(chip.props.style)).toMatchObject({ height: 44, paddingHorizontal: 14 });
  });
});
