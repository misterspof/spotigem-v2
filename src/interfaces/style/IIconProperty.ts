import type { Color } from '@/models/style/ColorModel'
import type { Flip, Provider, Rotate, Size, IconType } from '@/models/style/IconModel'

export interface IIconProperty {
    provider: Provider,
    type: IconType,
    color?: Color
    size?: Size | number
    rotate?: Rotate | number
    flip?: Flip
}