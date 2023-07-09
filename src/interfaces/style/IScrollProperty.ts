import type { Overflow } from "@/models/style/ScrollModel";

export interface IScrollProperty {
    overflowX?: Overflow
    overflowY?: Overflow
}

export const ScrollCssMap = {
    overflowX: 'overflow-x',
    overflowY: 'overflow-y',
};