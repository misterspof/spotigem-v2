<template>
    <div :style="menuStyle">
        <Item v-for="item in itemList" :key="item.name" v-bind="item"></Item>
    </div>
</template>

<script setup lang="ts">

import { computed } from 'vue'
import { Direction, Color } from '@/models/Enum';
import Item from '@/components/common/menu/Item.vue';
import type { IItem } from '@/components/common/menu/Item.vue';
import type { IFlexLayout } from '@/model/IFlexLayout';
@/enums/style/Border
export interface IMenu {
    itemList: Array<IItem>,
    layout?: IFlexLayout
}

const props = withDefaults(defineProps<IMenu>(),{
    layout: () => {
        return {
            display: 'flex',
            margin: '0px',
            padding: '10px',
            direction: Direction.HORIZONTAL,
            justify: 'flex-start',
            align: 'center',
            gap: '20px',
            wrap: false 
        }
    }
})

const menuStyle = computed(() => {
    return `display: ${props.layout.display};
            margin: ${props.layout.margin};
            padding: ${props.layout.padding};
            flex-direction: ${props.layout.direction === Direction.HORIZONTAL ? 'row' : 'column'};
            justify-content: ${props.layout.justify};
            align-items: ${props.layout.align}; 
            gap: ${props.layout.gap};
            flex-wrap: ${props.layout?.wrap}
            `
})

</script>

<style scoped></style>