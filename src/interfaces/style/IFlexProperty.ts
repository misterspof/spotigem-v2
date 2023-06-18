import type { FlexDisplay, Direction, JustifyContent, AlignItems, Wrap, Gap } from '@/models/style/FlexModel'

export interface IFlexProperty {
    display: FlexDisplay
    direction: Direction
    justify: JustifyContent
    align: AlignItems
    wrap: Wrap
    gap: Gap | string

    printStyle(): string
}
