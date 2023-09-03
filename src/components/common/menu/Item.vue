<template>
    <div :style="cssStyle" >
        <IconMdi v-if="props.iconProperty && showIcon" v-bind="props.iconProperty"></IconMdi>
        <Txt v-if="props.showText" :text="props.textProperty.text" :style="props.textProperty.style" ></Txt>
    </div>
</template>

<script lang="ts">

const defaultFlex = (): IFlexProperty => ({
    display: FlexDisplay.FLEX,
    direction: Direction.ROW,
    align: AlignItems.CENTER,
    justify: JustifyContent.CENTER,
    gap: new SizeValue(10, Unit.PX),
    wrap: Wrap.NOWRAP,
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

export interface IItemProps {
    textProperty: ITextProps
    iconProperty?: IIconMdi,
    showIcon?: boolean,
    showText?: boolean,
    linkUrl?: boolean,
    style?: {
        flex?: IFlexProperty,
    }
}

const props = withDefaults(defineProps<IItemProps>(), {
    showIcon: true,
    showText: true,
    style: (): Object | IComponentProperty => ({
        flex: defaultFlex()
    })
})

const componentProperty = reactive<IComponentProperty>({
    flex: props.style.flex,
})

const cssStyle = ref<string>()

watch(
    [() => props.style],
    () => {
        componentProperty.flex = { ...defaultFlex(), ...props.style.flex }
        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)

</script>
