export const Position = {
    ABSOLUTE: 'absolute',
    RELATIVE: 'relative'
} as const

export type Position = typeof Position[keyof typeof Position]