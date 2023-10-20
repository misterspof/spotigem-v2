import { FlexDisplay, Direction, JustifyContent, AlignItems, Wrap, type Gap } from '@/models/style/FlexModel'
import { Unit, type SizeValue, SizeNoUnit } from '@/models/style/SizingModel'

export interface IFlexProperty {
    display?: FlexDisplay
    direction?: Direction
    justify?: JustifyContent
    align?: AlignItems
    wrap?: Wrap
    gap?: Gap | SizeValue
}

export const FlexCssMap = {
    display: 'display',
    direction: 'flex-direction',
    justify: 'justify-content',
    align: 'align-items',
    wrap: 'flex-wrap',
    gap: 'gap',
};