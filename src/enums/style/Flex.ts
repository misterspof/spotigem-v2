import { Display } from "./Layout";

export enum FlexDisplay {
    FLEX = Display.FLEX
}

export enum Direction {
    ROW = 'row',
    ROW_REVERSE = 'row-reverse',
    COLUMN = 'column',
    COLUMN_REVERSE = 'column-reverse',
}

export enum JustifyContent {
    FLEX_START = 'flex-start',
    FLEX_END = 'flex-end',
    CENTER = 'center',
    SPACE_BETWEEN = 'space-between',
    SPACE_AROUND = 'space-around',
    SPACE_EVENLY = 'space-evenly',
}

export enum AlignItems {
    FLEX_START = 'flex-start',
    FLEX_END = 'flex-end',
    CENTER = 'center',
    BASELINE = 'baseline',
    STRETCH = 'stretch',
}

export enum Wrap {
    NOWRAP = 'nowrap',
    WRAP = 'wrap',
    WRAP_REVERSE = 'wrap-reverse',
}

export enum Gap {
    NONE = '0',
    XS = '0.25rem',
    SM = '0.5rem',
    MD = '1rem',
    LG = '1.5rem',
    XL = '2rem',
}