import type { BackgroundAttachment, BackgroundClip, BackgroundOrigin, BackgroundPosition, BackgroundRepeat, BackgroundSize } from '@/models/style/BackgroundModel'
import type { Color } from '@/models/style/ColorModel'
import { SizeNoUnit, SizeValue } from '@/models/style/SizingModel'

export interface IBackgroundProperty {
    backgroundColor?: Color
    backgroundImage?: string
    backgroundRepeat?: BackgroundRepeat
    backgroundPosition?: BackgroundPosition | SizeValue
    backgroundSize?: BackgroundSize | SizeValue
    backgroundAttachment?: BackgroundAttachment
    backgroundClip?: BackgroundClip
    backgroundOrigin?: BackgroundOrigin,
    opacity?: SizeNoUnit
}

export const BackgroundCssMap = {
    backgroundColor: 'background-color',
    backgroundImage: 'background-image',
    backgroundRepeat: 'background-repeat',
    backgroundPosition: 'background-position',
    backgroundSize: 'background-size',
    backgroundAttachment: 'background-attachment',
    backgroundClip: 'background-clip',
    backgroundOrigin: 'background-origin',
    opacity: 'opacity'
};