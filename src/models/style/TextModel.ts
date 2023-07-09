import { SizeValue, Unit } from "@/models/style/SizingModel";

export const FontFamily = {
  SPOTIGEM: `
      'spotigem-v2-font',
      system-ui,
      -apple-system,
      BlinkMacSystemFont,
      'Segoe UI',
      Roboto,
      Oxygen,
      Ubuntu,
      Cantarell,
      'Open Sans',
      'Helvetica Neue',
      sans-serif;
      -webkit-font-smoothing: antialiased;
    `,
} as const;

export type FontFamily = typeof FontFamily[keyof typeof FontFamily];

export const FontSize = {
  XS: new SizeValue(0.75, Unit.REM),
  SM: new SizeValue(0.875, Unit.REM),
  MD: new SizeValue(1, Unit.REM),
  LG: new SizeValue(1.125, Unit.REM),
  XL: new SizeValue(1.25, Unit.REM),
} as const;

export type FontSize = typeof FontSize[keyof typeof FontSize];

export const FontWeight = {
  NORMAL: 'normal',
  BOLD: 'bold',
  LIGHT: 'light',
  MEDIUM: 'medium',
} as const;

export type FontWeight = typeof FontWeight[keyof typeof FontWeight];

export const LineHeight = {
  NORMAL: 'normal',
  XS: new SizeValue(1.0),
  SM: new SizeValue(1.2),
  MD: new SizeValue(1.5),
  LG: new SizeValue(1.8),
  XL: new SizeValue(2.0),
} as const;

export type LineHeight = typeof LineHeight[keyof typeof LineHeight];

export const LetterSpacing = {
  NORMAL: 'normal',
  XS: new SizeValue(0.5, Unit.PX),
  SM: new SizeValue(1, Unit.PX),
  MD: new SizeValue(2, Unit.PX),
  LG: new SizeValue(3, Unit.PX),
  XL: new SizeValue(4, Unit.PX),
} as const;

export type LetterSpacing = typeof LetterSpacing[keyof typeof LetterSpacing];

export const TextDecoration = {
  NONE: 'none',
  UNDERLINE: 'underline',
  OVERLINE: 'overline',
  LINE_THROUGH: 'line-through',
  ITALIC: 'italic',
} as const;

export type TextDecoration = typeof TextDecoration[keyof typeof TextDecoration];

export const TextTransform = {
  UPPERCASE: 'uppercase',
  LOWERCASE: 'lowercase',
} as const;

export type TextTransform = typeof TextTransform[keyof typeof TextTransform];

export const TextAlign = {
  LEFT: 'left',
  CENTER: 'center',
  RIGHT: 'right',
} as const;

export type TextAlign = typeof TextAlign[keyof typeof TextAlign];
