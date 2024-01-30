import type { Cursor } from '@/models/style/CursorModel'

export interface IPointerProperty {
    cursor?: Cursor
}

export const PointerCssMap = {
    cursor: 'cursor',
};