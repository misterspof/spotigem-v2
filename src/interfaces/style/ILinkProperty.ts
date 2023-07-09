import type { Color } from '@/models/style/ColorModel'
import type { Cursor } from '@/models/style/CursorModel'
import type { Outline } from '@/models/style/OutlineModel'
import type { TextDecoration } from '@/models/style/TextModel'

export interface ILinkProperties {
    href: string
    color?: Color
    textDecoration?: TextDecoration
    cursor?: Cursor
    outline?: Outline
}

export const LinkCssMap = {
    href: 'href',
    color: 'color',
    textDecoration: 'text-decoration',
    cursor: 'cursor',
    outline: 'outline',
};