export const Outline = {
    NONE : 'none',
    DOTTED : 'dotted',
    DASHED : 'dashed',
    SOLID : 'solid',
    DOUBLE : 'double',
    GROOVE : 'groove',
    RIDGE : 'ridge',
    INSET : 'inset',
    OUTSET : 'outset'
} as const 

export type Outline = typeof Outline[keyof typeof Outline]

