<template>
    <div></div>
</template>

<script setup lang="ts">

import {computed, type Component, toDisplayString} from 'vue'
import type { IIconMdi } from '../icon/IconMdi.vue';
import { Order } from '@/models/style/ItemModel';
import type { IComponentProperty } from '@/interfaces/style/IComponentProperty';

export interface IItem {
    value: string,
    icon?: IIconMdi
    order?: Order,
    isNameHide?: boolean,
    isIconHide?: boolean,
    style?: IComponentProperty
}

// const testDefaultFlex: IFlexProperties = {
//     display: Display.FLEX,
//     direction: Direction.HORIZONTAL,
//     
// }


// const deafaultLayout: IFlexLayout = {
//     width: '100%',
//     display: 'flex',
//     direction: Direction.HORIZONTAL,
//     justify: 'start',
//     align: 'start',
//     gap: '10px',
//     wrap: 'nowrap',
// 
// }

const props = withDefaults(defineProps<IItem>(),{
     order: Order.ICON_FIRST, 
 })

// const itemStyle = computed(() => {return `gap: ${props.gap}; padding: ${props.padding}; ${props.link? 'cursor: pointer;': ''}`})
// const nameStyle = computed(() => {return `font-size: ${props.size}; color: white; ${props.link? 'cursor: pointer;': ''}`})
// const iconStyle = computed(() => {return `${props.link? 'cursor: pointer;': ''} color: white`})

</script>

<style scoped>

/*.item{
    width: 100%;
    display: flex;
    flex-wrap: nowrap;
    flex-direction: row;
    justify-content: start;
    align-items: start;
    background-color: none;
    border: none;
}

.item--selected:hover {
    background-color: v-bind('color');
    border-radius: 10px;
}*/

</style>