<template>
    <div :style="menuStyle">
        <Item v-for="item in itemList" :key="item.name" v-bind="item"></Item>
    </div>
</template>

<script setup lang="ts">

import { computed } from 'vue'
import { Direction } from '@/model/enum';
import Item from '@/components/common/menu/Item.vue';
import type { IItem } from '@/components/common/menu/Item.vue';


export interface IMenu {
    itemList: Array<IItem>,
    gap: string,
    direction?: Direction,
    justify?: string,
    align?: string,
    padding?: string
}

const props = withDefaults(defineProps<IMenu>(), {
    gap: '10px',
    direction: Direction.HORIZONTAL,
    padding: '10px',
    justify: 'flex-start',
    align: 'center'
})

const menuStyle = computed(() => {
    return `display: flex; 
            flex-direction: ${props.direction === Direction.HORIZONTAL? 'row':'column'};
            justify-content: ${props.justify};
            align-items: ${props.align}; 
            gap: ${props.gap}; 
            padding: ${props.padding};`
})

</script>

<style scoped></style>