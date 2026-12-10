import { router } from 'expo-router';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Fragment, useEffect, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { colors, layout, radius, shadows, spacing, typography } from '@/theme';

const BAR_HEIGHT = 84;
const BAR_SIDE_MARGIN = 10;
const ICON_SIZE = 34;
const ADD_BUTTON_SIZE = 90;
const ADD_BUTTON_BORDER = 6.75;
const ADD_BUTTON_RISE = 23;
const ADD_ICON_SIZE = 36;

export function TabBar({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const middle = Math.floor(state.routes.length / 2);
  const keyboardVisible = useKeyboardVisible();

  // No Android a barra subiria junto com o teclado e cobriria o conteúdo.
  if (keyboardVisible) return null;

  return (
    // A margem negativa faz a área do "+" ficar dentro deste contêiner: no Android,
    // toques fora dos limites do pai são ignorados.
    <View
      style={[
        styles.container,
        {
          paddingLeft: insets.left + BAR_SIDE_MARGIN,
          paddingRight: insets.right + BAR_SIDE_MARGIN,
        },
      ]}>
      <View
        role="tablist"
        style={[styles.bar, { height: BAR_HEIGHT + insets.bottom, paddingBottom: insets.bottom }]}>
        <BarBackground />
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
                <Text
                  style={[focused ? typography.labelActive : typography.label, { color }]}
                  numberOfLines={1}
                  maxFontSizeMultiplier={1.3}>
                  {label}
                </Text>
              </Pressable>
            </Fragment>
          );
        })}
      </View>

      <Pressable
        role="button"
        accessibilityLabel="Nova receita"
        onPress={() => router.push('/receita/nova')}
        style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}>
        <PlusIcon />
      </Pressable>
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

function BarBackground() {
  return (
    <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
      <Defs>
        <LinearGradient id="navbar" x1="0" y1="0" x2="0" y2="1">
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
    marginTop: -ADD_BUTTON_RISE,
    paddingTop: ADD_BUTTON_RISE,
    pointerEvents: 'box-none',
  },
  bar: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: layout.maxBarWidth,
    alignSelf: 'center',
    overflow: 'hidden',
    backgroundColor: colors.morangoDoce,
    borderTopLeftRadius: radius.navbar,
    borderTopRightRadius: radius.navbar,
    boxShadow: shadows.navbar,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  pressed: {
    opacity: 0.7,
  },
  addButtonSpace: {
    width: ADD_BUTTON_SIZE,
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
