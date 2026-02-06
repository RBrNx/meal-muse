import Color from 'color';
import { Colours } from '@library/styles';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ColorParam = typeof Color | string | ArrayLike<number> | number | { [key: string]: any };

const darken = (color: ColorParam, ratio: number) => {
  return Color(color).darken(ratio).toString();
};

const lighten = (color: ColorParam, ratio: number) => {
  return Color(color).lighten(ratio).toString();
};

const fade = (color: ColorParam, ratio: number) => {
  return Color(color).fade(ratio).toString();
};

const opaque = (color: ColorParam, ratio: number) => {
  return Color(color).opaquer(ratio).toString();
};

const getComplementaryColor = (color = '') => {
  const colorPart = color.slice(1);
  const ind = parseInt(colorPart, 16);
  let iter = ((1 << (4 * colorPart.length)) - 1 - ind).toString(16);
  while (iter.length < colorPart.length) {
    iter = `0${iter}`;
  }
  return `#${iter}`;
};

const getContrastingTextColor = (color: ColorParam) => {
  return Color(color).isLight() ? Colours.background : Colours.foreground;
};

export { darken, lighten, fade, opaque, getComplementaryColor, getContrastingTextColor };
