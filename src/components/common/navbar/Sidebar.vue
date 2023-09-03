<template>
    <div :style="cssStyle">
        <Menu v-bind="defaultMenuProps()"></Menu>
    </div>
</template>

<script lang="ts">

const defaultFlex = (): IFlexProperty => ({
    display: FlexDisplay.FLEX,
    direction: Direction.COLUMN,
    align: AlignItems.FLEX_START,
    justify: JustifyContent.FLEX_START,
    gap: new SizeValue(15, Unit.PX),
    wrap: Wrap.NOWRAP,
})

const defaultSizing = (): ISizingProperty => ({
    width: new SizeValue(15, Unit.PRC),
    height: new SizeValue(100, Unit.PRC),
    padding: new SizeValue(20, Unit.PX)
})

const defaultBackground = (): IBackgroundProperty => ({
    backgroundColor: Color.BLACK,
})

const defaultBorder = (): IBorderProperty => ({
    borderRadius: new SizeValue(10, Unit.PX)
})

const defaultScroll = (): IScrollProperty => ({
    overflowY: 'scroll',
    overflowX: Overflow.HIDDEN
})

const defaultMenuStyle = (): IItemProps => ({
    textProperty: {
        style: {
            text: {
                color: Color.GRAY_3,
                fontSize: new SizeValue(16, Unit.PX),
                fontWeight: new SizeNoUnit(100)
            }
        }
    },       
    iconProperty: {
        color: Color.GRAY_3,
        size: new SizeNoUnit(29)
    },
    style: {
        flex: {
            gap: new SizeValue(20, Unit.PX)
        },
        link: {
            cursor: Cursor.POINTER
        },
        background: {
            backgroundColor: Color.BLACK_3
        }
    }
}) as IItemProps


const defaultMenuProps = (): IMenuProps => ({
    items: [
        {
            textProperty: { ...{text: 'Home'}, ...defaultMenuStyle().textProperty},
            iconProperty: { ...{iconPath: IconPathMdi.HOME}, ...defaultMenuStyle().iconProperty},
            style: {...defaultMenuStyle().style},
            linkUrl: '/home',
        },
        {
            textProperty: { ...{text: 'Artist'}, ...defaultMenuStyle().textProperty},
            iconProperty: { ...{iconPath: IconPathMdi.ARTIST}, ...defaultMenuStyle().iconProperty},
            style: {...defaultMenuStyle().style},
            linkUrl: '/login'
        },
        {
            textProperty: { ...{text: 'Track'}, ...defaultMenuStyle().textProperty},
            iconProperty: { ...{iconPath: IconPathMdi.TRACK}, ...defaultMenuStyle().iconProperty},
            style: {...defaultMenuStyle().style},
            linkUrl: '/login'
        },
        {
            textProperty: { ...{text: 'Playlist'}, ...defaultMenuStyle().textProperty},
            iconProperty: { ...{iconPath: IconPathMdi.PLAYLIST}, ...defaultMenuStyle().iconProperty},
            style: {...defaultMenuStyle().style},
            linkUrl: '/login'
        },
    ],
    style: {
        flex: {
            direction: Direction.COLUMN,
            justify: JustifyContent.FLEX_START,
            align: AlignItems.FLEX_START,
            gap: new SizeValue(20, Unit.PX)
        } as IFlexProperty
    }
})


</script>

<script setup lang="ts">
import type { IBackgroundProperty } from '@/interfaces/style/IBackgroundProperty'
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty'
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty'
import type { IScrollProperty } from '@/interfaces/style/IScrollProperty'
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty'
import { Color } from '@/models/style/ColorModel'
import { FlexDisplay, Direction, AlignItems, JustifyContent, Wrap } from '@/models/style/FlexModel'
import { SizeNoUnit, SizeValue, Unit } from '@/models/style/SizingModel'
import Menu, { type IMenuProps } from '../menu/Menu.vue'
import { IconPathMdi } from '@/models/style/IconModel'
import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty'
import { reactive, ref, watch } from 'vue'
import type { IItemProps } from '../menu/Item.vue'
import { Overflow } from '@/models/style/ScrollModel'
import { Cursor } from '@/models/style/CursorModel'

export interface ISidebar {
    style?: {
        flex?: IFlexProperty,
        sizing?: ISizingProperty,
        background?: IBackgroundProperty,
        border?: IBorderProperty,
        scroll?: IScrollProperty
    }
}

// Define style props, if no value is been passed the default values
// are assumed
const props = withDefaults(defineProps<ISidebar>(), {
    style: (): IComponentProperty => ({
        flex: defaultFlex(),
        sizing: defaultSizing(),
        background: defaultBackground(),
        border: defaultBorder()
    })
})

// This is a generic interface for setting up css properties
const componentProperty = reactive<IComponentProperty>({
    flex: props.style.flex,
    background: props.style.background,
    sizing: props.style.sizing,
    border: props.style.border,
    scroll: props.style.scroll
})

// Reppresent the cssStyle string generate by the print style method
const cssStyle = ref<string>();

// Watcher watch for style changes 
watch(
    [() => props.style],
    () => {
        componentProperty.flex = { ...defaultFlex(), ...props.style.flex }
        componentProperty.background = { ...defaultBackground(), ...props.style.background }
        componentProperty.sizing = { ...defaultSizing(), ...props.style.sizing }
        componentProperty.border = { ...defaultBorder(), ...props.style.border }
        componentProperty.scroll = { ...defaultScroll(), ...props.style.scroll }

        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)

</script>