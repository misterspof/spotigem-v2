import type { Position } from "@/models/style/PositionModel";
import type { SizeValue } from "@/models/style/SizingModel";

export interface IPositionProperty {
    position?: Position,
    top?: SizeValue,
    bottom?:SizeValue
    left?:SizeValue
    right?:SizeValue
}

export const PositionCssMap = {
    position: 'position',
    top: 'top',
    bottom: 'bottom',
    left: 'left',
    right: 'right'
};