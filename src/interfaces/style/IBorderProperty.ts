import type { BorderStyle, BorderWidth, BorderRadius } from '@/models/style/BorderModel'
import type { Color } from '@/models/style/ColorModel'

export interface IBorderProperty {
    borderStyle?: BorderStyle
    borderWidth?: BorderWidth | string
    borderRadius?: BorderRadius | string
    borderColor?: Color

    printStyle(): string
}