<template>
    <SvgIcon
        :type="'mdi'" 
        :path="iconPath" 
        :size="size?.value" 
        :flip="flip" 
        :rotate="rotate"
        :style="iconStyle"
        @mouseover="handleHoverOnIcon"
        @mouseleave="handleHoverOffIcon"
        @click="handleClickIcon"
    >
    </SvgIcon>
</template>
<script setup lang="ts">

// Vue dependencies
import { computed } from 'vue'

// Custom dependencies
import type { SizeNoUnit } from '@/models/style/SizingModel';
import { EventIcon } from '@/models/components/EventModel';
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
    flip?: Flip,
    enableEvents?: EventIcon []
}

// Props Default Values definition
const props = withDefaults(defineProps<IIconMdiProps>(),{
    color: Color.BLACK,
    rotate: Rotate.NONE,
    enableEvents: () => []
})

// Computed Properties definition
const iconStyle = computed(() => `color: ${props.color}; flexShrink: 0`) 

// Emit Events definition
const emit = defineEmits<{
    (event: EventIcon, data: Object|undefined): void,
}>()

// Methods

/**
 * Handle click icon
 */
const handleClickIcon = () => {
    if(props.enableEvents.includes(EventIcon.CLICK))
        emit(EventIcon.CLICK, undefined)
}

/**
 * Handle hover on icon
 */
const handleHoverOnIcon = () => {
    if(props.enableEvents.includes(EventIcon.HOVER_ON))
        emit(EventIcon.HOVER_ON, undefined)
}

/**
 * Hadle hover off icon
 */
const handleHoverOffIcon = () => {
    if(props.enableEvents.includes(EventIcon.HOVER_OFF))
        emit(EventIcon.HOVER_OFF, undefined)
}

</script>
