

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
import { PageName, PageUrl } from '@/models/page/PageModel'

export interface ISidebar {
    selected: PageName,
    menuProps?: IMenuProps,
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
    width: new SizeValue(250, Unit.PX),
    height: new SizeValue(100, Unit.PRC),
    paddingLeft: new SizeValue(10, Unit.PX),
    paddingTop: new SizeValue(10, Unit.PX)
})

const defaultBackground = (): IBackgroundProperty => ({
    backgroundColor: Color.BLACK,
})

const defaultBorder = (): IBorderProperty => ({
    borderRadius: new SizeValue(10, Unit.PX)
})

const defaultScroll = (): IScrollProperty => ({
    overflowY: 'scroll',
    overflowX: Overflow.AUTO
})

const defaultItemStyle = (): IItemProps => ({
    textProperty: {
        style: {
            text: {
                color: Color.GRAY_1,
                fontSize: new SizeValue(16, Unit.PX),
                fontWeight: new SizeNoUnit(100)
            }
        }
    },       
    iconProperty: {
        color: Color.GRAY_1,
        size: new SizeNoUnit(29)
    },
    hoverProperty: {
        textProperty: {
            style: {
            text: {
                color: Color.WHITE,
                fontSize: new SizeValue(16, Unit.PX),
                fontWeight: new SizeNoUnit(100)
                }
            }
        },
        iconProperty: {
            color: Color.WHITE,
            size: new SizeNoUnit(29)
        },
        background: {
            backgroundColor: Color.BLACK_3
        }
    },
    style: {
        flex: {
            gap: new SizeValue(15, Unit.PX)
        },
        link: {
            cursor: Cursor.POINTER
        },
        background: {
            backgroundColor: Color.INHERIT
        },
        border: {
            borderRadius: new SizeValue(5, Unit.PX)
        }
    }
}) as IItemProps

const defaultMenuProps = (): IMenuProps => ({
    items: [
        {
            textProperty: { ...{text: PageName.HOME},  ...defaultItemStyle().textProperty},
            iconProperty: { ...{iconPath: IconPathMdi.HOME}, ...defaultItemStyle().iconProperty},
            style: {...defaultItemStyle().style},
            linkUrl: PageUrl.HOME,
            hoverProperty: {...defaultItemStyle().hoverProperty}
        },
        {
            textProperty: { ...{text: PageName.ARTIST}, ...defaultItemStyle().textProperty},
            iconProperty: { ...{iconPath: IconPathMdi.ARTIST}, ...defaultItemStyle().iconProperty},
            style: {...defaultItemStyle().style},
            linkUrl: PageUrl.ARTIST,
            hoverProperty: {...defaultItemStyle().hoverProperty}

        },
        {
            textProperty: { ...{text: PageName.TRACK}, ...defaultItemStyle().textProperty},
            iconProperty: { ...{iconPath: IconPathMdi.TRACK}, ...defaultItemStyle().iconProperty},
            style: {...defaultItemStyle().style},
            linkUrl: PageUrl.TRACK,
            hoverProperty: {...defaultItemStyle().hoverProperty}
        },
        {
            textProperty: { ...{text: PageName.PLAYLIST}, ...defaultItemStyle().textProperty},
            iconProperty: { ...{iconPath: IconPathMdi.PLAYLIST}, ...defaultItemStyle().iconProperty},
            style: {...defaultItemStyle().style},
            linkUrl: PageUrl.PLAYLIST,
            hoverProperty: {...defaultItemStyle().hoverProperty}
        },
        {
            textProperty: { ...{text: PageName.PLAYLIST}, ...defaultItemStyle().textProperty},
            iconProperty: { ...{iconPath: IconPathMdi.PLAYLIST}, ...defaultItemStyle().iconProperty},
            style: {...defaultItemStyle().style},
            linkUrl: PageUrl.PLAYLIST,
            hoverProperty: {...defaultItemStyle().hoverProperty}
        },
        {
            textProperty: { ...{text: PageName.PLAYLIST}, ...defaultItemStyle().textProperty},
            iconProperty: { ...{iconPath: IconPathMdi.PLAYLIST}, ...defaultItemStyle().iconProperty},
            style: {...defaultItemStyle().style},
            linkUrl: PageUrl.PLAYLIST,
            hoverProperty: {...defaultItemStyle().hoverProperty}
        },
        {
            textProperty: { ...{text: PageName.PLAYLIST}, ...defaultItemStyle().textProperty},
            iconProperty: { ...{iconPath: IconPathMdi.PLAYLIST}, ...defaultItemStyle().iconProperty},
            style: {...defaultItemStyle().style},
            linkUrl: PageUrl.PLAYLIST,
            hoverProperty: {...defaultItemStyle().hoverProperty}
        },
    ],
    style: {
        flex: {
            direction: Direction.COLUMN,
            justify: JustifyContent.FLEX_START,
            align: AlignItems.FLEX_START,
            gap: new SizeValue(15, Unit.PX)
        } as IFlexProperty
    }
})


</script>

<template>
    <div :style="cssStyle">
        <Menu v-bind="defaultMenuProps()"></Menu>
    </div>
</template>