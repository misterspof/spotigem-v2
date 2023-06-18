<template>
    <!--<div v-if="icon && order === Order.ICON_FIRST" class="item item--selected" :style="itemStyle" @click="$router.push(link)">
        <component v-if="!isIconHide" @click="$router.push(link)" :style="iconStyle" :is="icon.component" v-bind="icon.props"></component>
        <div v-if="!isNameHide" @click="$router.push(link)" :style="nameStyle"> {{ name }} </div>
    </div>
    <div v-if="icon && order === Order.NAME_FIRST" class="item item--selected" @click="$router.push(link)">
        <div v-if="!isNameHide" @click="$router.push(link)" :style="nameStyle"> {{ name }} </div>
        <component v-if="!isIconHide" @click="$router.push(link)" :style="iconStyle" :is="icon.component" v-bind="icon.props"></component>
    </div>
    <div v-if="!icon" class="item item--selected">
        <div v-if="!isNameHide" @click="$router.push(link)" :style="nameStyle"> {{ name }} </div>
    </div>-->
</template>

<script setup lang="ts">

import {computed, type Component, toDisplayString} from 'vue'
// import {Order, Color, Justify, Direction, Display} from '@/models/Enum'
//import { type IIconModel } from '@/models/IIconModel'
// import type { IFlexLayout } from '@/model/IFlexLayout'
// import type { ILayout } from '@/model/ILayout'
// import type { IFlexProperties } from '@/interfaces/style/IFlexProperties'
//import type { IFlexLayout } from '@/models/layout/IFlexLayout'

export interface IIconItem {
    component: Object,
//    props: IIconModel
}

export interface IItem {
    name: string,
//    order?: Order,
    icon?: IIconItem | undefined
    isNameHide?: boolean,
    isIconHide?: boolean,
    link?: string,
    //layout?: ILayout
    // gap?:string,
    // padding?: string, 
    // size?: string,
    // color?: Color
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

// const props = withDefaults(defineProps<IItem>(),{
//     order: Order.ICON_FIRST, 
//     icon: undefined,
//     isNameHide: false,
//     isIconHide: false,
//     link: '',
//     layout: () => deafaultLayout
//     // gap: '10px',
//     // padding: '10px',
//     // size: '18px',
//     // color: Color.BLACK
// })

// const itemStyle = computed(() => {return `gap: ${props.gap}; padding: ${props.padding}; ${props.link? 'cursor: pointer;': ''}`})
// const nameStyle = computed(() => {return `font-size: ${props.size}; color: white; ${props.link? 'cursor: pointer;': ''}`})
// const iconStyle = computed(() => {return `${props.link? 'cursor: pointer;': ''} color: white`})

</script>

<style scoped>

.item{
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
/*    background-color: v-bind('color');
    border-radius: 10px;*/
}

</style>