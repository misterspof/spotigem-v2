export const Display = {
    FLEX: 'flex',
    BLOCK: 'block',
    INLINE: 'inline',
    INLINE_BLOCK: 'inline-block',
} as const;

export type Display = typeof Display[keyof typeof Display];