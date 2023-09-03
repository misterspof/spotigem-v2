<template>
    <div :style="cssStyle" @click="handleClick()" @mouseover="handleOnHover()" @mouseleave="handleHoverOff()">
        <IconMdi v-if="props.iconProperty && showIcon" v-bind="props.iconProperty"></IconMdi>
        <Txt v-if="props.showText" :text="props.textProperty.text" :style="props.textProperty.style" ></Txt>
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
    backgroundColor: Color.BLACK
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

import Txt, { type ITextProps } from '@/components/common/text/Txt.vue'
import type { IIconMdi } from '../icon/mdi/IconMdi.vue';
import IconMdi from '@/components/common/icon/mdi/IconMdi.vue';
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty';
import { reactive, ref, watch } from 'vue';
import { type IComponentProperty, printStyle } from '@/interfaces/style/IComponentProperty';
import { AlignItems, Direction, FlexDisplay, JustifyContent, Wrap } from '@/models/style/FlexModel';
import { SizeValue, Unit } from '@/models/style/SizingModel';
import type { IBackgroundProperty } from '@/interfaces/style/IBackgroundProperty';
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty';
import { useRouter } from 'vue-router'
import type { ILinkProperty } from '@/interfaces/style/ILinkProperty';
import { Cursor } from '@/models/style/CursorModel';
import { Color } from '@/models/style/ColorModel';

export interface IItemProps {
    textProperty: ITextProps
    iconProperty?: IIconMdi,
    showIcon?: boolean,
    showText?: boolean,
    linkUrl?: string,
    style?: {
        flex?: IFlexProperty,
        sizing?: ISizingProperty,
        link?: ILinkProperty,
        background?: IBackgroundProperty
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
        background: defaultBackground()
    })
})

const componentProperty = reactive<IComponentProperty>({
    flex: props.style.flex,
    sizing: props.style.sizing,
    link: props.style.link,
    background: defaultBackground()
})

const cssStyle = ref<string>()

const handleClick = () => {
    if (props.linkUrl) router.push(props.linkUrl)
}

const handleOnHover = () => {
    if (componentProperty.background?.backgroundColor){
        componentProperty.background.backgroundColor = props.style.background?.backgroundColor
    }

}

const handleHoverOff = () => {
    if (componentProperty.background?.backgroundColor){
        componentProperty.background.backgroundColor = defaultBackground().backgroundColor
    }
}

watch(
    [() => props.style, () => componentProperty.background],
    () => {
        componentProperty.flex = { ...defaultFlex(), ...props.style.flex }
        componentProperty.sizing = {...defaultSizing(), ...props.style.sizing}
        componentProperty.link = { ...defaultLinkProperty(), ...props.style.link}
        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)

</script>
