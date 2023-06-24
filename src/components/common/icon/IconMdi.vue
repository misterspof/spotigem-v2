<template>
    <SvgIcon 
        :type="type" 
        :path="path" 
        :size="size" 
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
import { Flip, IconType, Provider, Rotate, IconSize } from '@/models/style/IconModel';

export interface IIconMdi {
    type: IconType,
    color?: Color
    size?: IconSize | number
    rotate?: Rotate | number
    flip?: Flip
}

const props = withDefaults(defineProps<IIconMdi>(),{
    color: Color.BLACK_2,
    size: IconSize.XXXL,
    rotate: Rotate.NONE,
})

const iconStyle = computed(() => `color: ${props.color}`)  
const path = ref(props.type)
const type = 'mdi'

</script>
<style scoped></style>