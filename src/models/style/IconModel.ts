export const Flip = {
    HORIZONTAL: 'horizontal',
    VERTICAL: 'vertical',
    BOTH: 'both',
} as const;

export type Flip = typeof Flip[keyof typeof Flip];

export const Size = {
    XS: 12,
    SM: 16,
    MD: 18,
    LG: 22,
    XL: 24,
} as const;

export type Size = typeof Size[keyof typeof Size];

export const Rotate = {
    NONE: 0,
    DEG_45: 45,
    DEG_90: 90,
    DEG_135: 135,
    DEG_180: 180,
    DEG_225: 225,
    DEG_270: 270,
    DEG_315: 315,
} as const;

export type Rotate = typeof Rotate[keyof typeof Rotate];