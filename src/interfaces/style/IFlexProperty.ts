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

// Example implementation of the printStyle() method
export class FlexProperty implements IFlexProperty {
    display: FlexDisplay;
    direction: Direction;
    justify: JustifyContent;
    align: AlignItems;
    wrap: Wrap;
    gap: Gap | string;

    constructor(
        display: FlexDisplay,
        direction: Direction,
        justify: JustifyContent,
        align: AlignItems,
        wrap: Wrap,
        gap: Gap | string
    ) {
        this.display = display;
        this.direction = direction;
        this.justify = justify;
        this.align = align;
        this.wrap = wrap;
        this.gap = gap;
    }

    printStyle(): string {
        return `
        display: ${this.display};
        flex-direction: ${this.direction};
        justify-content: ${this.justify};
        align-items: ${this.align};
        flex-wrap: ${this.wrap};
        gap: ${this.gap};
      `;
    }
}