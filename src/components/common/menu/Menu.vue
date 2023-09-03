<script lang="ts">

const defaultFlex = (): IFlexProperty => ({
    display: FlexDisplay.FLEX,
    direction: Direction.COLUMN,
    align: AlignItems.CENTER,
    justify: JustifyContent.CENTER,
    gap: new SizeValue(10, Unit.PX),
    wrap: Wrap.NOWRAP,
})

const defaultSizing = (): ISizingProperty => ({
    width: new SizeValue(100, Unit.PRC)
})

</script>

<script setup lang="ts">

import type { IFlexProperty } from '@/interfaces/style/IFlexProperty';
import type { IItemProps } from './Item.vue';
import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty';
import { AlignItems, Direction, FlexDisplay, JustifyContent, Wrap } from '@/models/style/FlexModel';
import { SizeValue, Unit } from '@/models/style/SizingModel';
import { reactive, ref, watch } from 'vue';
import Item from './Item.vue';
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty';

export interface IMenuProps {
    items: IItemProps[],
    showIcons?: boolean,
    showTexts?: boolean,
    style?: {
        flex?: IFlexProperty,
        sizing?: ISizingProperty,
    }
}

const props = withDefaults(defineProps<IMenuProps>(), {
    showIcons: true,
    showTexts: true,
    style: (): Object | IComponentProperty => ({
        flex: defaultFlex(),
        sizing: defaultSizing()
    })
})

const componentProperty = reactive<IComponentProperty>({
    flex: props.style.flex,
})

const cssStyle = ref<string>()

watch(
    [() => props.style],
    () => {
        componentProperty.flex = { ...defaultFlex(), ...props.style.flex },
        componentProperty.sizing = { ...defaultSizing(), ...props.style.sizing }

        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)

</script>

<template>
    <div :style="cssStyle">
        <Item v-for="item in items" :key="item.textProperty.text" v-bind="{...{showIcon: props.showIcons, showText: props.showTexts}, ...item}"></Item>
    </div>
</template>