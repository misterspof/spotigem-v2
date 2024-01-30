import type { Margin, Padding, Width, Height, Unit, SizeValue, SizeNoUnit } from '@/models/style/SizingModel'

export interface ISizingProperty {
    size?: SizeValue | SizeNoUnit
    margin?: Margin | SizeValue
    padding?: Padding | SizeValue
    paddingTop?: Padding | SizeValue
    paddingBottom?: Padding | SizeValue
    paddingLeft?: Padding | SizeValue
    paddingRight?: Padding | SizeValue
    width?: Width | SizeValue
    height?: Height | SizeValue
    maxWidth?: SizeValue
    minWidth?: SizeValue
    minHeight?: SizeValue
    maxHeight?: SizeValue
}

export const SizingCssMap = {
    margin: 'margin',
    padding: 'padding',
    paddingTop: 'padding-top',
    paddingBottom: 'padding-bottom',
    paddingLeft: 'padding-left',
    paddingRight: 'padding-right',
    width: 'width',
    height: 'height',
    maxWidth: 'max-width',
    minWidth: 'min-width',
    maxHeight: 'max-height',
    minHeight: 'min-height'
}