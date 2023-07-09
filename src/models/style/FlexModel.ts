import { Display } from "@/models/style/LayoutModel";
import { SizeValue, Unit } from "@/models/style/SizingModel";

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
    NONE: new SizeValue(0),
    XS: new SizeValue(0.25, Unit.REM),
    SM: new SizeValue(0.5, Unit.REM),
    MD: new SizeValue(1, Unit.REM),
    LG: new SizeValue(1.5, Unit.REM),
    XL: new SizeValue(2, Unit.REM),
} as const;

export type Gap = typeof Gap[keyof typeof Gap];
