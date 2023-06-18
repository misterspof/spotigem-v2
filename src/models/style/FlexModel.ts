import { Display } from "./LayoutModel";

export const FlexDisplay = {
    FLEX: Display.FLEX
} as const;

export type FlexDisplay = typeof FlexDisplay[keyof typeof FlexDisplay];

export const Direction = {
    ROW: 'row',
    ROW_REVERSE: 'row-reverse',
    COLUMN: 'column',
    COLUMN_REVERSE: 'column-reverse',
} as const;

export type Direction = typeof Direction[keyof typeof Direction];

export const JustifyContent = {
    FLEX_START: 'flex-start',
    FLEX_END: 'flex-end',
    CENTER: 'center',
    SPACE_BETWEEN: 'space-between',
    SPACE_AROUND: 'space-around',
    SPACE_EVENLY: 'space-evenly',
} as const;

export type JustifyContent = typeof JustifyContent[keyof typeof JustifyContent];

export const AlignItems = {
    FLEX_START: 'flex-start',
    FLEX_END: 'flex-end',
    CENTER: 'center',
    BASELINE: 'baseline',
    STRETCH: 'stretch',
} as const;

export type AlignItems = typeof AlignItems[keyof typeof AlignItems];

export const Wrap = {
    NOWRAP: 'nowrap',
    WRAP: 'wrap',
    WRAP_REVERSE: 'wrap-reverse',
} as const;

export type Wrap = typeof Wrap[keyof typeof Wrap];

export const Gap = {
    NONE: '0',
    XS: '0.25rem',
    SM: '0.5rem',
    MD: '1rem',
    LG: '1.5rem',
    XL: '2rem',
} as const;

export type Gap = typeof Gap[keyof typeof Gap];
