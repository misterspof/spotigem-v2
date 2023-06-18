export const Overflow = {
    VISIBLE: 'visible',
    HIDDEN: 'hidden',
    SCROLL: 'scroll',
    AUTO: 'auto',
} as const;

export type Overflow = typeof Overflow[keyof typeof Overflow]