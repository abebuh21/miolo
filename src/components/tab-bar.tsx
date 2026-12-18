import { router } from 'expo-router';
import { BottomTabBarHeightCallbackContext, type BottomTabBarProps } from 'expo-router/js-tabs';
import { Fragment, type ReactNode, useContext, useEffect, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { colors, layout, radius, shadows } from '@/theme';

const BAR_HEIGHT = 84;
const BAR_SIDE_MARGIN = 10;
// Posições do Figma (barra de 370 px): ícones de 26 px a 25 px do topo, o pontinho da aba ativa
// de 5 px logo abaixo, e as abas externas afastadas das bordas.
const BAR_INNER_PADDING = 24;
const ITEM_WIDTH = 55;
const ICON_SIZE = 26;
const ICON_TOP = 25;
const DOT_SIZE = 5;
const DOT_TOP = 58;
const ADD_BUTTON_SIZE = 90;
const ADD_BUTTON_BORDER = 6.75;
const ADD_BUTTON_RISE = 23;
const ADD_ICON_SIZE = 36;

type TabBarProps = BottomTabBarProps & {
  /** Algo que flutua logo acima da barra, como o mini card do preparo. Entra na altura que a barra informa. */
  acima?: ReactNode;
};

export function TabBar({ state, descriptors, emitter, navigateToTab, insets, acima }: TabBarProps) {
  const middle = Math.floor(state.routes.length / 2);
  const keyboardVisible = useKeyboardVisible();
  const informarAltura = useContext(BottomTabBarHeightCallbackContext);

  // Sem a barra, as telas não precisam de espaço para ela.
  useEffect(() => {
    if (keyboardVisible) informarAltura?.(0);
  }, [keyboardVisible, informarAltura]);

  // No Android a barra subiria junto com o teclado e cobriria o conteúdo.
  if (keyboardVisible) return null;

  return (
    // A barra flutua sobre as telas, que ocupam o fundo todo: o que a barra não cobre (os cantos
    // arredondados e as margens) deixa o conteúdo aparecer. A área do "+" fica dentro deste
    // contêiner porque, no Android, toques fora dos limites do pai são ignorados.
    <View
      onLayout={({ nativeEvent }) => informarAltura?.(nativeEvent.layout.height)}
      style={[
        styles.container,
        {
          paddingLeft: insets.left + BAR_SIDE_MARGIN,
          paddingRight: insets.right + BAR_SIDE_MARGIN,
        },
      ]}>
      {acima}
      <View style={styles.area}>
        <View
          role="tablist"
          style={[styles.bar, { height: BAR_HEIGHT + insets.bottom }]}>
          <BarBackground />
          <View style={[styles.items, { paddingBottom: insets.bottom }]}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const focused = index === state.index;
            const color = focused ? colors.papel : colors.morangoClaro;
            const label = options.title ?? route.name;

            const onPress = () => {
              const event = emitter.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!focused && !event.defaultPrevented) {
                navigateToTab(route.key);
              }
            };

            return (
              <Fragment key={route.key}>
                {index === middle && <View style={styles.addButtonSpace} />}
                <Pressable
                  role="tab"
                  aria-selected={focused}
                  accessibilityLabel={label}
                  onPress={onPress}
                  onLongPress={() => emitter.emit({ type: 'tabLongPress', target: route.key })}
                  style={({ pressed }) => [styles.item, pressed && styles.pressed]}>
                  {options.tabBarIcon?.({ focused, color, size: ICON_SIZE })}
                  {focused && <View style={styles.dot} aria-hidden />}
                </Pressable>
              </Fragment>
            );
          })}
          </View>
        </View>

        <Pressable
          role="button"
          accessibilityLabel="Nova receita"
          onPress={() => router.push('/receita/nova')}
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}>
          <PlusIcon />
        </Pressable>
      </View>
    </View>
  );
}

function useKeyboardVisible() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setVisible(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setVisible(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return visible;
}

// O gradiente segue os 84 px do design; a área da safe area abaixo continua no tom final.
function BarBackground() {
  return (
    <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
      <Defs>
        <LinearGradient
          id="navbar"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2={BAR_HEIGHT}>
          <Stop offset="0.53" stopColor={colors.morangoDoce} />
          <Stop offset="0.92" stopColor={colors.morangoEscuro} />
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#navbar)" />
    </Svg>
  );
}

function PlusIcon() {
  return (
    <Svg width={ADD_ICON_SIZE} height={ADD_ICON_SIZE} viewBox="0 0 36 36">
      <Path
        d="M18 7.875V30.375M6.75 19.125H29.25"
        stroke={colors.papel}
        strokeWidth={11.25}
        strokeLinecap="round"
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'box-none',
  },
  // O botão "+" sobe além da barra, por isso a área começa acima dela.
  area: {
    paddingTop: ADD_BUTTON_RISE,
    pointerEvents: 'box-none',
  },
  bar: {
    width: '100%',
    maxWidth: layout.maxBarWidth,
    alignSelf: 'center',
    overflow: 'hidden',
    borderTopLeftRadius: radius.navbar,
    borderTopRightRadius: radius.navbar,
    boxShadow: shadows.navbar,
  },
  items: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: BAR_INNER_PADDING,
  },
  item: {
    // No Figma os ícones ficam a 55 px um do outro e a 25 px do "+"; em telas estreitas encolhem.
    flexBasis: ITEM_WIDTH,
    flexShrink: 1,
    alignItems: 'center',
    // Fica com a altura toda da barra: o alvo de toque passa de 44 px mesmo com o ícone de 26.
    paddingTop: ICON_TOP,
  },
  dot: {
    position: 'absolute',
    top: DOT_TOP,
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: radius.full,
    backgroundColor: colors.papel,
  },
  pressed: {
    opacity: 0.7,
  },
  addButtonSpace: {
    flexBasis: ADD_BUTTON_SIZE,
    flexGrow: 1,
    flexShrink: 0,
  },
  addButton: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
    width: ADD_BUTTON_SIZE,
    height: ADD_BUTTON_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.morango,
    borderWidth: ADD_BUTTON_BORDER,
    borderColor: colors.creme,
    borderRadius: radius.full,
    boxShadow: shadows.floatingButton,
  },
});
