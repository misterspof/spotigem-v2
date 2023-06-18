import type { BackgroundAttachment, BackgroundClip, BackgroundOrigin, BackgroundRepeat } from '@/models/style/BackgroundModel'
import type { Color } from '@/models/style/ColorModel'

export interface IBackgroundProperty {
    color?: Color
    backgroundImage?: string
    backgroundRepeat?: BackgroundRepeat
    backgroundPosition?: string
    backgroundSize?: string
    backgroundAttachment?: BackgroundAttachment
    backgroundClip?: BackgroundClip
    backgroundOrigin?: BackgroundOrigin

    printStyle(): string
}