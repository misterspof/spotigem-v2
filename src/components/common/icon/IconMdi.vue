<template>
    <SvgIcon 
        :type="type" 
        :path="path" 
        :size="size?.value" 
        :flip="flip" 
        :rotate="rotate" 
        :style="iconStyle">
    </SvgIcon>
</template>
<script setup lang="ts">

import { ref } from 'vue'
import { computed } from 'vue'
import SvgIcon from '@jamescoyle/vue-icon'

import { Color } from '@/models/style/ColorModel';
import { Flip, IconType, Rotate, IconSize } from '@/models/style/IconModel';
import type { SizeValue } from '@/models/style/SizingModel';

export interface IIconMdi {
    type: IconType,
    color?: Color,
    size?: IconSize | SizeValue,
    rotate?: Rotate | number,
    flip?: Flip
}

const props = withDefaults(defineProps<IIconMdi>(),{
    color: Color.BLACK_2,
    rotate: Rotate.NONE
})

const iconStyle = computed(() => `color: ${props.color}`)  
const path = ref(props.type)
const type = 'mdi'

</script>
<style scoped></style>