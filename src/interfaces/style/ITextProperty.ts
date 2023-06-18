import type { Color } from '@/models/style/ColorModel'
import type {FontSize, TextAlign, FontFamily, FontWeight, LineHeight, LetterSpacing, TextDecoration, TextTransform} from '@/models/style/TextModel'

export interface ITextProperty {
    value: string
    color?: Color
    fontSize?: FontSize | string
    textAlign?: TextAlign
    fontFamily?: FontFamily
    fontWeight?: FontWeight
    lineHeight?: LineHeight
    letterSpacing?: LetterSpacing
    textDecoration?: TextDecoration
    textTransform?: TextTransform

    printStyle(): string
}