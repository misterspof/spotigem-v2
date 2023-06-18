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
import type { IIconProperty } from '@/interfaces/style/IIconProperty';
import { Color } from '@/models/style/ColorModel';
import { Flip, Rotate, Size } from '@/models/style/IconModel';

const props = withDefaults(defineProps<IIconProperty>(),{
    color: Color.BLACK,
    size: Size.MD,
    rotate: Rotate.NONE,
    flip: Flip.NONE
})

const iconStyle = computed(() => `color: ${props.color};`)  
const path = ref(props.type)
const type = props.provider

</script>
<style scoped></style>