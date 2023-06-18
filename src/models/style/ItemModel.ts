export const Order = {
    NAME_FIRST: 0,
    ICON_FIRST: 1,
} as const;

export type Order = typeof Order[keyof typeof Order];