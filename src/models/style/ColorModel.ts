export const Color = {
    TRANSPARENT: 'trasparent',
    INHERIT: 'inherit',
    GREEN: '#1DB954',
    GREEN_1: '#1ED760',
    WHITE: '#FFFFFF',
    WHITE_1: '#F8F8F8',
    WHITE_2: '#F2F1F1',
    WHITE_3: '#EFEFEF',
    BLACK_SOLID: '#000000',
    BLACK: '#121212',
    BLACK_1: '#181818',
    BLACK_2: '#191414',
    BLACK_3: '#242424',
    BLACK_4: '#282828',
    BLACK_5: '#292929',
    GRAY: '#D2D2D2',
    GRAY_1: '#CACACAB9',
    GRAY_2: '#B3B3B3',
    GRAY_3: '#A7A7A7',
    GRAY_4: '#727272',
    RED_ERROR: '#f15e6c'
} as const;

export type Color = typeof Color[keyof typeof Color];