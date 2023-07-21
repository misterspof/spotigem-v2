const BASE_MARGIN: number = 4;
const BASE_PADDING: number = 4;
const BASE_WIDTH: number = 50;
const BASE_HEIGHT: number = 50;

export class SizeValue {

  value: number
  unit?: Unit

  constructor(value: number, unit?: Unit) {
    this.value = value;
    this.unit = unit;
  }

  toString() {
    return `${this.value}${this.unit}`
  }
}

export class SizeNoUnit {
  value: number

  constructor(value:number){
    this.value = value
  }

  toString() {
    return `${this.value}`
  }
}

export const Unit = {
  PX: 'px',
  EM: 'em',
  REM: 'rem',
  PRC: '%',
  VW: 'vw',
  VH: 'vh',
} as const;

export type Unit = typeof Unit[keyof typeof Unit];

export const Margin = {
  NONE: new SizeValue(BASE_MARGIN * 0, Unit.PX),
  XS: new SizeValue(BASE_MARGIN, Unit.PX),
  SM: new SizeValue(BASE_MARGIN * 2, Unit.PX),
  MD: new SizeValue(BASE_MARGIN * 2, Unit.PX),
  LG: new SizeValue(BASE_MARGIN * 3, Unit.PX),
  XL: new SizeValue(BASE_MARGIN * 4, Unit.PX),
} as const;


export type Margin = typeof Margin[keyof typeof Margin];

export const Padding = {
  NONE: new SizeValue(BASE_PADDING * 0, Unit.PX),
  XS: new SizeValue(BASE_PADDING * 1, Unit.PX),
  SM: new SizeValue(BASE_PADDING * 2, Unit.PX),
  MD: new SizeValue(BASE_PADDING * 3, Unit.PX),
  LG: new SizeValue(BASE_PADDING * 4, Unit.PX),
  XL: new SizeValue(BASE_PADDING * 5, Unit.PX),
} as const;

export type Padding = typeof Padding[keyof typeof Padding];

export const Width = {
  NONE: new SizeValue(BASE_WIDTH * 0, Unit.PX),
  XS: new SizeValue(BASE_WIDTH * 1, Unit.PX),
  SM: new SizeValue(BASE_WIDTH * 2, Unit.PX),
  MD: new SizeValue(BASE_WIDTH * 4, Unit.PX),
  LG: new SizeValue(BASE_WIDTH * 6, Unit.PX),
  XL: new SizeValue(BASE_WIDTH * 10, Unit.PX),
} as const;

export type Width = typeof Width[keyof typeof Width];

export const Height = {
  NONE: new SizeValue(BASE_HEIGHT * 0, Unit.PX),
  XS: new SizeValue(BASE_HEIGHT * 1, Unit.PX),
  SM: new SizeValue(BASE_HEIGHT * 2, Unit.PX),
  MD: new SizeValue(BASE_HEIGHT * 4, Unit.PX),
  LG: new SizeValue(BASE_HEIGHT * 6, Unit.PX),
  XL: new SizeValue(BASE_HEIGHT * 10, Unit.PX),
} as const;

export type Height = typeof Height[keyof typeof Height];