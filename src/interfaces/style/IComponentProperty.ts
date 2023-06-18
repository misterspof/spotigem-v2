import type { IFlexProperty } from '@/interfaces/style/IFlexProperty'
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty'
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty'
import type { ITextProperty } from '@/interfaces/style/ITextProperty'
import type { IIconProperty } from '@/interfaces/style/IIconProperty'
import type { IScrollProperty } from './IScrollProperty'
import type { IBackgroundProperty } from './IBackgroundProperty'
import type { ILinkProperties } from './ILinkProperty'

export interface IComponentProperty {
    flex?: IFlexProperty
    sizing?: ISizingProperty
    border?: IBorderProperty
    text?: ITextProperty
    icon?: IIconProperty
    scroll?: IScrollProperty
    background?: IBackgroundProperty
    link?: ILinkProperties

    printStyle(): string
}