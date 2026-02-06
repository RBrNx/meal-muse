import { DarkTheme, type Theme } from '@react-navigation/native';
import { Colours } from '.';

const NavigationTheme: Theme = {
  ...DarkTheme,
  colors: {
    background: Colours.background,
    border: Colours.border,
    card: Colours.cardBackground,
    notification: Colours.error,
    primary: Colours.primary,
    text: Colours.foreground,
  },
};

export { NavigationTheme };
