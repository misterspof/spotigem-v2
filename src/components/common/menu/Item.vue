<template>
    <div :style="cssStyle" @click="handleClick()" @mouseover="handleOnHover()" @mouseleave="handleHoverOff()">
        <IconMdi v-if="props.iconProperty && showIcon" v-bind="iconItem == undefined ? props.iconProperty : iconItem"></IconMdi>
        <Txt v-if="props.showText" v-bind="textItem == undefined ? props.textProperty: textItem" ></Txt>
    </div>
</template>

<script lang="ts">

const defaultFlex = (): IFlexProperty => ({
    display: FlexDisplay.FLEX,
    direction: Direction.ROW,
    align: AlignItems.CENTER,
    justify: JustifyContent.FLEX_START,
    gap: new SizeValue(10, Unit.PX),
    wrap: Wrap.NOWRAP,
})

const defaultBackground = (): IBackgroundProperty => ({
    backgroundColor: Color.TRANSPARENT
})

const defaultBorder = (): IBorderProperty => ({
    borderRadius: new SizeValue(0, Unit.PX)
})

const defaultSizing = (): ISizingProperty => ({
    width: new SizeValue(100, Unit.PRC),
    padding: new SizeValue(8, Unit.PX)
})

const defaultLinkProperty = (): ILinkProperty => ({
    cursor: Cursor.DEFAULT
})

</script>
<script setup lang="ts">

import { type IComponentProperty, printStyle } from '@/interfaces/style/IComponentProperty';
import type { IIconMdi } from '../icon/mdi/IconMdi.vue';
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty';
import type { IBackgroundProperty } from '@/interfaces/style/IBackgroundProperty';
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty';
import type { ILinkProperty } from '@/interfaces/style/ILinkProperty';
import { Cursor } from '@/models/style/CursorModel';
import { Color } from '@/models/style/ColorModel';
import { useRouter } from 'vue-router'
import { AlignItems, Direction, FlexDisplay, JustifyContent, Wrap } from '@/models/style/FlexModel';
import { SizeValue, Unit } from '@/models/style/SizingModel';
import { reactive, ref, watch } from 'vue';
import IconMdi from '@/components/common/icon/mdi/IconMdi.vue';
import Txt, { type ITextProps } from '@/components/common/text/Txt.vue'
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty';

export interface IItemProps {
    textProperty: ITextProps,
    iconProperty?: IIconMdi,
    data?: Object
    showIcon?: boolean,
    showText?: boolean,
    linkUrl?: string,
    hoverProperty?: {
        textProperty?: ITextProps,
        iconProperty?: IIconMdi
        background?: IBackgroundProperty
    },
    clickProperty?: {
        textProperty?: ITextProps,
        iconProperty?: IIconMdi
        background?: IBackgroundProperty
    },
    defaultProperty?:{
        textProperty?: ITextProps,
        iconProperty?: IIconMdi
        background?: IBackgroundProperty
    }
    style?: {
        flex?: IFlexProperty,
        sizing?: ISizingProperty,
        link?: ILinkProperty,
        background?: IBackgroundProperty,
        border?: IBorderProperty
    }
}

const router = useRouter()

const props = withDefaults(defineProps<IItemProps>(), {
    showIcon: true,
    showText: true,
    style: (): Object | IComponentProperty => ({
        flex: defaultFlex(),
        sizing: defaultSizing(),
        link: defaultLinkProperty(),
        background: defaultBackground(),
        border: defaultBorder()
    })
})

const emit = defineEmits<{
    (event: 'selectItem', data: Object): void
    (event: 'hoverItem', data: Object): void
}>()


const componentProperty = reactive<IComponentProperty>({
    flex: props.style.flex,
    sizing: props.style.sizing,
    link: props.style.link,
    background: props.style.background,
    border: props.style.border
})

const textItem = ref<ITextProps>()
const iconItem = ref<IIconMdi>()
const cssStyle = ref<string>()

const handleClick = () => {
    if (componentProperty.background?.backgroundColor){
        componentProperty.background.backgroundColor = props.hoverProperty?.background?.backgroundColor
    }
    if (props.linkUrl) router.push(props.linkUrl)
}

const handleOnHover = () => {
    if (componentProperty.background?.backgroundColor){
        componentProperty.background.backgroundColor = props.hoverProperty?.background?.backgroundColor
        cssStyle.value = printStyle.call(componentProperty)
    }
    if(props.hoverProperty?.textProperty){
        textItem.value = {...props.textProperty, ...props.hoverProperty.textProperty}
    }
    if(props.hoverProperty?.iconProperty){
        iconItem.value = {...props.iconProperty, ...props.hoverProperty.iconProperty}
    }
}

const handleHoverOff = () => {
    if (componentProperty.background?.backgroundColor){
        componentProperty.background.backgroundColor = defaultBackground().backgroundColor
        cssStyle.value = printStyle.call(componentProperty)
    }
    textItem.value = undefined
    iconItem.value = undefined
}

watch(
    [() => props.style],
    () => {
        componentProperty.flex = { ...defaultFlex(), ...props.style.flex }
        componentProperty.sizing = {...defaultSizing(), ...props.style.sizing}
        componentProperty.link = { ...defaultLinkProperty(), ...props.style.link}
        componentProperty.background = {...defaultBackground(), ...props.style.background}
        componentProperty.border = {...defaultBorder(), ...props.style.border}
        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)

</script>