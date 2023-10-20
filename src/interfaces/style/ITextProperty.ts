import type { Color } from '@/models/style/ColorModel'
import type { SizeNoUnit, SizeValue } from '@/models/style/SizingModel'
import type { FontSize, TextAlign, FontFamily, FontWeight, LineHeight, LetterSpacing, TextDecoration, TextTransform } from '@/models/style/TextModel'

export interface ITextProperty {
    color?: Color
    fontSize?: FontSize | string | SizeValue
    textAlign?: TextAlign
    fontFamily?: FontFamily
    fontWeight?: FontWeight | SizeNoUnit
    lineHeight?: LineHeight
    letterSpacing?: LetterSpacing
    textDecoration?: TextDecoration
    textTransform?: TextTransform
    opacity?: SizeNoUnit
}

export const TextCssMap = {
    color: 'color',
    fontSize: 'font-size',
    textAlign: 'text-align',
    fontFamily: 'font-family',
    fontWeight: 'font-weight',
    lineHeight: 'line-height',
    letterSpacing: 'letter-spacing',
    textDecoration: 'text-decoration',
    textTransform: 'text-transform',
    opacity: 'opacity',
};