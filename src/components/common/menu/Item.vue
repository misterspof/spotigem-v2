<template>
    <div v-if="icon && order === Order.ICON_FIRST" class="item" :style="itemStyle">
        <component v-if="!isIconHide" @click="$router.push(link)" :style="iconStyle" :is="icon.component" v-bind="icon.props"></component>
        <div v-if="!isNameHide" @click="$router.push(link)" :style="nameStyle"> {{ name }} </div>
    </div>
    <div v-if="icon && order === Order.NAME_FIRST" class="item">
        <div v-if="!isNameHide" @click="$router.push(link)" :style="nameStyle"> {{ name }} </div>
        <component v-if="!isIconHide" @click="$router.push(link)" :style="iconStyle" :is="icon.component" v-bind="icon.props"></component>
    </div>
    <div v-if="!icon">
        <div v-if="!isNameHide" @click="$router.push(link)" :style="nameStyle"> {{ name }} </div>
    </div>
</template>

<script setup lang="ts">

import {computed, type Component} from 'vue'
import {Order} from '@/model/enum'
import { type IIconModel } from '@/model/icon/IIconModel'

export interface IIconItem {
    component: Object,
    props: IIconModel
}

export interface IItem {
    name: string,
    icon?: IIconItem | undefined
    isNameHide?: boolean,
    order?: Order,
    isIconHide?: boolean,
    link?: string,
    gap?:string,
    padding?: string, 
    size?: string,
    color?: string
}

const props = withDefaults(defineProps<IItem>(),{
    icon: undefined,
    iconProps: undefined,
    isNameHide: false,
    order: Order.ICON_FIRST, 
    isIconHide: false,
    isLink: false,
    link: '',
    gap: '10px',
    padding: '10px',
    size: '18px',
    color: 'black'
})

const itemStyle = computed(() => {return `gap: ${props.gap}; padding: ${props.padding};`})
const nameStyle = computed(() => {return `font-size: ${props.size}; color: ${props.color}; ${props.link? 'cursor: pointer;': ''}`})
const iconStyle = computed(() => {return `${props.link? 'cursor: pointer;': ''}`})

</script>

<style scoped>

.item{
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    background-color: none;
    border: none;
}

.item--link{
    cursor: pointer
}


</style>