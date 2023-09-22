<template>
        <div class="spinner-animation" :style="cssStyle"></div>
</template>

<script lang="ts">

const defaultBorder = (): IBorderProperty => ({
    borderWidth: BorderWidth.THICK,
    borderColor: Color.GRAY_1,
    borderTopColor: Color.WHITE,
    borderStyle: BorderStyle.SOLID,
    borderRadius: BorderRadius.CIRCLE
})

</script>
<script setup lang="ts">

import { reactive, ref, watch } from 'vue'
import { Color } from '@/models/style/ColorModel'
import { BorderRadius, BorderStyle, BorderWidth } from '@/models/style/BorderModel'
import { IconSize } from '@/models/style/IconModel'
import { SizeValue, Unit } from '@/models/style/SizingModel'
import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty'
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty'

export interface ISpinnerProps {
    style?: {
        sizing?: SizeValue
        border?: IBorderProperty
    }
}

const props = withDefaults(defineProps<ISpinnerProps>(), {
    style: () => ({
        sizing: new SizeValue(IconSize.MD.value, Unit.PX),
        border: defaultBorder()
    })
});

const componentProperty = reactive<IComponentProperty>({
    sizing: {width: props.style.sizing, height: props.style.sizing},
    border: props.style.border
})

const cssStyle = ref<string>();

watch(
    [() => props.style],
    () => {
        componentProperty.border = { ...defaultBorder(), ...props.style.border }
        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)

</script>
<style scoped>
.spinner-animation {
    animation: spin 1s ease-in-out infinite;
    -webkit-animation: spin 1s ease-in-out infinite;
    animation-delay: 0.10s; /* Add a delay of 0.5 seconds */
    -webkit-animation-delay: 0.5s; /* Vendor-prefixed for cross-browser support */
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