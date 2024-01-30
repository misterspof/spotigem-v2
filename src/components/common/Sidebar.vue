<template>
    <div :style="cssStyle">
        <Menu v-bind="defaultMenuStyle(selectedPage)"></Menu>
    </div>
</template>

<script setup lang="ts">

// Import vue and other dependencies
import { reactive, ref, watch } from 'vue'

// Import custom dependencies
import type { IBackgroundProperty } from '@/interfaces/style/IBackgroundProperty'
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty'
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty'
import type { IScrollProperty } from '@/interfaces/style/IScrollProperty'
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty'
import type { IItemProps } from '@/components/shared/Item.vue'
import { Color } from '@/models/style/ColorModel'
import { FlexDisplay, Direction, AlignItems, JustifyContent, Wrap } from '@/models/style/FlexModel'
import { SizeNoUnit, SizeValue, Unit } from '@/models/style/SizingModel'
import { IconPathMdi } from '@/models/style/IconModel'
import { Overflow } from '@/models/style/ScrollModel'
import { Cursor } from '@/models/style/CursorModel'
import { PageName, PageUrl } from '@/models/page/PageModel'
import { EventItem, EventMenu } from '@/models/components/EventModel'
import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty'

// Import components
import Menu, { type IMenuProps } from '@/components/shared/Menu.vue'

// Component props
export interface ISidebar {
    selectedPage: PageName,
    menuProps?: IMenuProps,
    style?: {
        flex?: IFlexProperty,
        sizing?: ISizingProperty,
        background?: IBackgroundProperty,
        border?: IBorderProperty,
        scroll?: IScrollProperty
    }
}

// Components default values
const props = withDefaults(defineProps<ISidebar>(), {
    style: (): IComponentProperty => ({
        flex: defaultSidebarStyle().flex(),
        sizing: defaultSidebarStyle().sizing(),
        background: defaultSidebarStyle().background(),
        border: defaultSidebarStyle().border(),
        scroll: defaultSidebarStyle().scroll()
    })
})


// Variables and reactive properties
const cssStyle = ref<string>('');
const componentProperty = reactive<IComponentProperty>({
    flex: props.style.flex,
    background: props.style.background,
    sizing: props.style.sizing,
    border: props.style.border,
    scroll: props.style.scroll
})


// Watchter: observe nested style properties forcing style prints
watch(
    [() => props.style],
    () => {
        componentProperty.flex = { ...defaultSidebarStyle().flex(), ...props.style.flex }
        componentProperty.background = { ...defaultSidebarStyle().background(), ...props.style.background }
        componentProperty.sizing = { ...defaultSidebarStyle().sizing(), ...props.style.sizing }
        componentProperty.border = { ...defaultSidebarStyle().border(), ...props.style.border }
        componentProperty.scroll = { ...defaultSidebarStyle().scroll(), ...props.style.scroll }

        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)

</script>

<script lang="ts">

// Default style functions
const defaultSidebarStyle = () => ({
    flex: (): IFlexProperty => ({
        display: FlexDisplay.FLEX,
        direction: Direction.COLUMN,
        align: AlignItems.FLEX_START,
        justify: JustifyContent.FLEX_START,
        gap: new SizeValue(15, Unit.PX),
        wrap: Wrap.NOWRAP,
    }),
    sizing: (): ISizingProperty => ({
        width: new SizeValue(250, Unit.PX),
        height: new SizeValue(100, Unit.PRC),
        paddingLeft: new SizeValue(10, Unit.PX),
        paddingTop: new SizeValue(10, Unit.PX)
    }),
    background: (): IBackgroundProperty => ({
        backgroundColor: Color.BLACK,
    }),
    border: (): IBorderProperty => ({
        borderRadius: new SizeValue(10, Unit.PX)
    }),
    scroll: (): IScrollProperty => ({
        overflowY: 'scroll',
        overflowX: Overflow.AUTO
    })
})

// default style for the item components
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
    selectedItemProperty: {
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

const defaultMenuStyle = (selectedPage: PageName): IMenuProps => {
    return {
        items: [
            createMenuItem(PageName.HOME, PageUrl.HOME, IconPathMdi.HOME, [EventItem.CLICK], PageName.HOME === selectedPage),
            createMenuItem(PageName.PLAYLIST, PageUrl.PLAYLIST, IconPathMdi.PLAYLIST, [EventItem.CLICK], PageName.PLAYLIST === selectedPage),
            createMenuItem(PageName.ALBUM, PageUrl.ALBUM, IconPathMdi.ALBUM, [EventItem.CLICK], PageName.ALBUM === selectedPage),
            createMenuItem(PageName.ARTIST, PageUrl.ARTIST, IconPathMdi.ARTIST, [EventItem.CLICK], PageName.ARTIST === selectedPage),
            createMenuItem(PageName.TRACK, PageUrl.TRACK, IconPathMdi.TRACK, [EventItem.CLICK], PageName.TRACK === selectedPage),
            createMenuItem(PageName.TEST, PageUrl.TEST, IconPathMdi.TEST, [EventItem.CLICK], PageName.TEST === selectedPage),
        ],            

        enableEvents: [EventMenu.SELECTED_ITEM],
        style: {
            flex: {
                direction: Direction.COLUMN,
                justify: JustifyContent.FLEX_START,
                align: AlignItems.FLEX_START,
                gap: new SizeValue(15, Unit.PX)
            } as IFlexProperty
        }
    }
}

const createMenuItem = (pageName: PageName, url: PageUrl, iconName: IconPathMdi, enableEvents: EventItem[], selected: boolean): IItemProps => ({
    textProperty: { ...{text: pageName}, ...defaultItemStyle().textProperty},
    iconProperty: { ...{iconPath: iconName}, ...defaultItemStyle().iconProperty},
    style: {...defaultItemStyle().style},
    enableEvents: enableEvents,
    linkUrl: url,
    hoverProperty: {...defaultItemStyle().hoverProperty},
    selectedItemProperty: {...defaultItemStyle().selectedItemProperty},
    isItemSelected: selected
})

</script>

