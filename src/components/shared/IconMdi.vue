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

// Vue dependencies
import { computed } from 'vue'

// Custom dependencies
import type { SizeNoUnit } from '@/models/style/SizingModel';
import { Color } from '@/models/style/ColorModel';
import { Flip, IconPathMdi, Rotate, IconSize } from '@/models/style/IconModel';

// Components dependencies
import SvgIcon from '@jamescoyle/vue-icon'

// Props definition
export interface IIconMdiProps {
    iconPath: IconPathMdi,
    color?: Color,
    size?: IconSize | SizeNoUnit,
    rotate?: Rotate | number,
    flip?: Flip
}

// Props Default Values definition
const props = withDefaults(defineProps<IIconMdiProps>(),{
    color: Color.BLACK,
    rotate: Rotate.NONE
})

// Computed Properties definition
const iconStyle = computed(() => `color: ${props.color}`)  

</script>
