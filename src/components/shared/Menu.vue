<template>
    <div :style="cssStyle">
        <Item v-for="item in menuItems" :key="item.textProperty.text" v-bind="item" @click-item="handleSelectedItem"></Item>
    </div>
</template>

<script setup lang="ts">

// Vue dependencies
import { computed, reactive, ref, watch } from 'vue';

// Custom dependencies
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty';
import type { IItemProps } from '@/components/shared/Item.vue';
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty';
import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty';
import { AlignItems, Direction, FlexDisplay, JustifyContent, Wrap } from '@/models/style/FlexModel';
import { SizeValue, Unit } from '@/models/style/SizingModel';

// Components dependencies
import Item from './Item.vue';
import { EventMenu } from '@/models/components/EventModel';

// Props definition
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

// Props Default Values definition
const props = withDefaults(defineProps<IMenuProps>(), {
    showIcons: true,
    showTexts: true,
    enableEvents: () => [EventMenu.SELECTED_ITEM],
    style: (): Object | IComponentProperty => ({
        flex: defaultFlex(),
        sizing: defaultSizing()
    })
})

// Reactive Properties definition
const cssStyle = ref<string>('')
const componentProperty = reactive<IComponentProperty>({
    flex: props.style.flex,
})

// Computed Properties definition
const menuItems = computed(() => {
    return props.items.map(
        (item) => ({
            ...item,
            showIcon: props.showIcons,
            showText: props.showTexts
        })
    )
})

// Watchter definition
watch(
    [() => props.style],
    () => {
        componentProperty.flex = { ...defaultFlex(), ...props.style.flex },
            componentProperty.sizing = { ...defaultSizing(), ...props.style.sizing }

        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)

// Emit Events definition
const emit = defineEmits<{
    (event: EventMenu, data: Object|undefined): void,
}>()

// Methods definition

/**
 * Handle menu selection event of the menu item component 
 * @param data - the data associated with a spcefic menu item
 */
const handleSelectedItem = (data: Object | undefined) => {
    if(props.enableEvents.includes(EventMenu.SELECTED_ITEM))
        emit(EventMenu.SELECTED_ITEM, data)
}

</script>

<script lang="ts">

/**
 * Return the default flex property for the menu
 */
const defaultFlex = (): IFlexProperty => ({
    display: FlexDisplay.FLEX,
    direction: Direction.COLUMN,
    align: AlignItems.CENTER,
    justify: JustifyContent.CENTER,
    gap: new SizeValue(10, Unit.PX),
    wrap: Wrap.NOWRAP,
})

/**
 * Return the default sizing property for the menu
 */
const defaultSizing = (): ISizingProperty => ({
    width: new SizeValue(100, Unit.PRC)
})

</script>