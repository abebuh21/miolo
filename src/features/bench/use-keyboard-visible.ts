import { useEffect, useState } from 'react';
import { Keyboard } from 'react-native';

/** `true` enquanto o teclado está aberto. */
export function useKeyboardVisible() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const abriu = Keyboard.addListener('keyboardDidShow', () => setVisivel(true));
    const fechou = Keyboard.addListener('keyboardDidHide', () => setVisivel(false));
    return () => {
      abriu.remove();
      fechou.remove();
    };
  }, []);

  return visivel;
}
