<template>
    <div class="spinner" :style="spinStyle"></div>
</template>
<script setup lang="ts">

import { computed } from 'vue'
import type { IIconModel } from '@/models/IIconModel'
import { IComponentProperty } from '@/interfaces/style/IComponentProperty';

export interface IIconSpinner extends IIconModel {
    borderSize?: number
    borderColor?: string
}

const props = withDefaults(defineProps<IComponentProperty>(),{

    border: () => {
        return {
            borderColor: 
        }
    },

})

// const props = withDefaults(defineProps<IIconSpinner>(), {
//     size: 18,
//     color: 'black',
//     flip: undefined,
//     rotate: undefined,
//     borderSize: 3,
//     borderColor: 'rgba(202, 202, 202, 0.726)'
// })
// 
const spinStyle = computed(() =>
    `
        width: ${props.size}px;
        height: ${props.size}px;
        border: ${props.borderSize}px solid ${props.borderColor};
        border-top-color: ${props.color};
    `
)

</script>
<style scoped>
.spinner {
    display: inline-block;
    border-radius: 100%;
    animation: 2s ease-in-out infinite;
    -webkit-animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
    to {
        -webkit-transform: rotate(360deg);
    }
}

@-webkit-keyframes spin {
    to {
        -webkit-transform: rotate(360deg);
    }
}
</style>