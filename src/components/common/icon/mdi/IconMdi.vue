<template>
    <SvgIcon 
        :type="'mdi'" 
        :path="iconPath" 
        :size="size?.value" 
        :flip="flip" 
        :rotate="rotate"
        :style="iconStyle"
        >
    </SvgIcon>
</template>
<script setup lang="ts">

import { ref } from 'vue'
import { computed } from 'vue'
import SvgIcon from '@jamescoyle/vue-icon'

import { Color } from '@/models/style/ColorModel';
import { Flip, IconPathMdi, Rotate, IconSize } from '@/models/style/IconModel';
import type { SizeNoUnit } from '@/models/style/SizingModel';

export interface IIconMdi {
    iconPath: IconPathMdi,
    color?: Color,
    size?: IconSize | SizeNoUnit,
    rotate?: Rotate | number,
    flip?: Flip
}

const props = withDefaults(defineProps<IIconMdi>(),{
    color: Color.BLACK,
    rotate: Rotate.NONE
})

const iconStyle = computed(() => `color: ${props.color}`)  

</script>
<style scoped></style>