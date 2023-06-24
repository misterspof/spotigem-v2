export const BorderStyle = {
    NONE : 'none',
    SOLID : 'solid',
    DASHED : 'dashed',
    DOTTED : 'dotted',
    DOUBLE : 'double',
    GROOVE : 'groove',
    RIDGE : 'ridge',
    INSET : 'inset',
    OUTSET : 'outset'
} as const;

export type BorderStyle = typeof BorderStyle[keyof typeof BorderStyle] 

export const BorderWidth = {
    THIN : '1px',
    MEDIUM : '2px',
    THICK : '3px',
    BOLD: '5px',
    HEAVY: '12px'
} as const;

export type BorderWidth = typeof BorderWidth[keyof typeof BorderWidth] 

export const BorderRadius = {
    SMALL : '4px',
    MEDIUM : '8px',
    LARGE : '12px',
    CIRCLE : '50%',
} as const;
 
export type BorderRadius = typeof BorderRadius[keyof typeof BorderRadius] 
