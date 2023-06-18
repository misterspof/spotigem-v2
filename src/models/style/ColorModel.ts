export const Color = {
    GREEN: '#1DB954',
    WHITE: '#FFFFFF',
    BLACK: '#191414',
} as const;

export type Color = typeof Color[keyof typeof Color];