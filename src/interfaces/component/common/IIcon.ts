import type { Color } from "@/models/style/ColorModel"
import type { Flip, IconSize, IconType, Rotate } from "@/models/style/IconModel"
import type { SizeValue } from "@/models/style/SizingModel"

export interface IIcon {
    type: IconType,
    color?: Color
    size?: IconSize | SizeValue
    rotate?: Rotate | number
    flip?: Flip
}