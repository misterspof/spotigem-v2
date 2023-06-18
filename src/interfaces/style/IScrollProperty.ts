import type { Overflow } from "@/models/style/ScrollModel";

export interface IScrollProperty {
    overflowX?: Overflow
    overflowY?: Overflow

    printStyle(): string
}