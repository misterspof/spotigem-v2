export const Margin = {
  NONE: '0px',
  XS: '2px',
  SM: '4px',
  MD: '8px',
  LG: '12px',
  XL: '16px',
} as const;

export type Margin = typeof Margin[keyof typeof Margin];

export const Padding = {
  NONE: '0px',
  XS: '2px',
  SM: '4px',
  MD: '8px',
  LG: '12px',
  XL: '16px',
} as const;

export type Padding = typeof Padding[keyof typeof Padding];

export const Width = {
  XS: '50px',
  SM: '100px',
  MD: '200px',
  LG: '300px',
  XL: '500px',
} as const;

export type Width = typeof Width[keyof typeof Width];

export const Height = {
  XS: '50px',
  SM: '100px',
  MD: '200px',
  LG: '300px',
  XL: '500px',
} as const;

export type Height = typeof Height[keyof typeof Height];