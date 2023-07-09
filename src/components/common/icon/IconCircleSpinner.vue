<template>
    <div class="spinner-animation" :style="iconCircleSpinnerStyle"></div>
</template>
<script setup lang="ts">

// import vue properties
import { computed } from 'vue'

// import models
import { Color } from '@/models/style/ColorModel'
import { BorderWidth } from '@/models/style/BorderModel'
import { IconSize } from '@/models/style/IconModel'
import { SizeValue, Unit } from '@/models/style/SizingModel'

// import types
import type { IIcon } from '@/interfaces/component/common/IIcon'
import type { IComponentProperty } from '@/interfaces/style/IComponentProperty'


//export interface IIconCircleSpinner  {
//    size?: IconSize | number,
//    color?: Color,
//    borderWidth?: BorderWidth | SizeValue,
//    borderTopColor?: Color,
//    borderColor?: Color
//}

export interface IIconCircleSpinner extends IIcon {
    border: {
        borderColor?: Color,
        borderWidth?: BorderWidth
    }
}

const props = withDefaults(defineProps<IIconCircleSpinner>(), {
    size: (): SizeValue => ({ value: IconSize.MD.value, unit: Unit.PX }),
    border: () => ({ borderColor: Color.BLACK_2, borderWidth: BorderWidth.THICK }),
    flip: undefined,
    rotate: undefined
});

const componentProperty: IComponentProperty = {
    sizing: {
        width: props.size,
        height: props.size
    },
    border: {
        borderWidth: props.border.borderWidth,
        borderTopColor: props.color,
        borderColor: props.border.borderColor
    }
}
//const props = withDefaults(defineProps<IIconCircleSpinner>(),{
//    size: IconSize.XL,
//    borderWidth: BorderWidth.THICK,
//    borderTopColor: Color.BLACK_2,
//    borderColor: Color.WHITE_3
//})

//const iconCircleSpinnerStyle = computed(() =>
//    `
//        display: ${Display.INLINE_BLOCK};
//        width: ${props.size}px;
//        height: ${props.size}px;
//        border-style: ${BorderStyle.SOLID};
//        border-radius: ${BorderRadius.CIRCLE};
//        border-color: ${props.borderColor};
//        border-width: ${props.borderWidth.toString()};
//        border-top-color: ${props.borderTopColor};
//    `
//)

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