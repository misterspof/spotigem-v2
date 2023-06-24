<template>
    <div class="spinner-animation" :style="iconCircleSpinnerStyle"></div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { BorderRadius, BorderStyle, BorderWidth } from '@/models/style/BorderModel'
import { Display } from '@/models/style/LayoutModel'
import { IconSize } from '@/models/style/IconModel'
import { Color } from '@/models/style/ColorModel'

export interface IIconCircleSpinner  {
    size?: IconSize | number,
    color?: Color,
    borderWidth?: BorderWidth | string,
    borderTopColor?: Color,
    borderColor?: Color
}

const props = withDefaults(defineProps<IIconCircleSpinner>(),{
    size: IconSize.XL,
    borderWidth: BorderWidth.THICK,
    borderTopColor: Color.BLACK_2,
    borderColor: Color.WHITE_3
})

const iconCircleSpinnerStyle = computed(() =>
    `
        display: ${Display.INLINE_BLOCK};
        width: ${props.size}px;
        height: ${props.size}px;
        border-style: ${BorderStyle.SOLID};
        border-radius: ${BorderRadius.CIRCLE};
        border-color: ${props.borderColor};
        border-width: ${props.borderWidth};
        border-top-color: ${props.borderTopColor};
    `
)

</script>
<style scoped>
.spinner-animation {
    animation: 1s ease-in-out infinite;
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