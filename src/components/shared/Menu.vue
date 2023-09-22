<template>
    <div :style="cssStyle">
        <Item v-for="item in menuItems" :key="item.textProperty.text" v-bind="item" @click-item="handleSelectedItem"></Item>
    </div>
</template>

<script setup lang="ts">

// Import vue and other dependencies
import { computed, reactive, ref, watch } from 'vue';

// Import custom dependencies
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty';
import type { IItemProps } from '@/components/shared/Item.vue';
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty';
import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty';
import { AlignItems, Direction, FlexDisplay, JustifyContent, Wrap } from '@/models/style/FlexModel';
import { SizeValue, Unit } from '@/models/style/SizingModel';

// Import components
import Item from './Item.vue';
import { EventMenu } from '@/models/components/EventModel';


// Component props
export interface IMenuProps {
    items: IItemProps[],
    showIcons?: boolean,
    showTexts?: boolean,
    enableEvents?: EventMenu[]
    style?: {
        flex?: IFlexProperty,
        sizing?: ISizingProperty,
    }
}

// Components default values
const props = withDefaults(defineProps<IMenuProps>(), {
    showIcons: true,
    showTexts: true,
    enableEvents: () => [EventMenu.SELECTED_ITEM],
    style: (): Object | IComponentProperty => ({
        flex: defaultFlex(),
        sizing: defaultSizing()
    })
})

// Variables and reactive properties
const cssStyle = ref<string>('')
const componentProperty = reactive<IComponentProperty>({
    flex: props.style.flex,
})

// Events emit definition: Define the possible events that the component will trigger
const emit = defineEmits<{
    (event: EventMenu, data: Object|undefined): void,
}>()

// Computed properties: React when one of his properties change
const menuItems = computed(() => {
    return props.items.map(
        (item) => ({
            ...item,
            showIcon: props.showIcons,
            showText: props.showTexts
        })
    )
})

// Watchter: observe nested style properties forcing style prints
watch(
    [() => props.style],
    () => {
        componentProperty.flex = { ...defaultFlex(), ...props.style.flex },
            componentProperty.sizing = { ...defaultSizing(), ...props.style.sizing }

        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)

// Methods
const handleSelectedItem = (data: Object | undefined) => {
    if(props.enableEvents.includes(EventMenu.SELECTED_ITEM))
        emit(EventMenu.SELECTED_ITEM, data)
}

</script>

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