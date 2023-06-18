import type { Margin, Padding, Width, Height } from '@/models/style/SizingModel'

export interface ISizingProperty {
    margin?: Margin | string
    padding?: Padding | string
    width?: Width | string
    height?: Height | string

    printStyle(): string
}