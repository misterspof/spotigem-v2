import type { BorderStyle, BorderWidth, BorderRadius } from '@/models/style/BorderModel'
import type { Color } from '@/models/style/ColorModel'
import type { SizeValue } from '@/models/style/SizingModel'

export interface IBorderProperty {
  borderStyle?: BorderStyle
  borderWidth?: BorderWidth | SizeValue
  borderRadius?: BorderRadius | SizeValue
  borderColor?: Color
  borderTopColor?: Color
  borderBottomColor?: Color
  borderLeftColor?: Color

}

export const BorderCssMap = {
  borderStyle: 'border-style',
  borderWidth: 'border-width',
  borderRadius: 'border-radius',
  borderColor: 'border-color',
  borderTopColor: 'border-top-color',
  borderBottomColor: 'border-bottom-color',
  borderLeftColor: 'border-left-color',
}