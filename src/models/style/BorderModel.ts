import { SizeValue, Unit } from "@/models/style/SizingModel";

export const BorderStyle = {
  NONE: 'none',
  SOLID: 'solid',
  DASHED: 'dashed',
  DOTTED: 'dotted',
  DOUBLE: 'double',
  GROOVE: 'groove',
  RIDGE: 'ridge',
  INSET: 'inset',
  OUTSET: 'outset'
} as const;

export type BorderStyle = typeof BorderStyle[keyof typeof BorderStyle]

export const BorderWidth = {
  THIN: new SizeValue(1, Unit.PX),
  MEDIUM: new SizeValue(2, Unit.PX),
  THICK: new SizeValue(3, Unit.PX),
  BOLD: new SizeValue(5, Unit.PX),
  HEAVY: new SizeValue(12, Unit.PX),
} as const;

export type BorderWidth = typeof BorderWidth[keyof typeof BorderWidth];

export const BorderRadius = {
  SMALL: new SizeValue(4, Unit.PX),
  MEDIUM: new SizeValue(8, Unit.PX),
  LARGE: new SizeValue(12, Unit.PX),
  CIRCLE: new SizeValue(50, Unit.PRC),
} as const;

export type BorderRadius = typeof BorderRadius[keyof typeof BorderRadius];

