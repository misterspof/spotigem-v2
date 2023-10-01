<template>
        <div class="spinner-animation" :style="cssStyle"></div>
</template>

<script setup lang="ts">

// Vue dependencies
import { reactive, ref, watch } from 'vue'

// Custom dependencies
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty'
import { Color } from '@/models/style/ColorModel'
import { BorderRadius, BorderStyle, BorderWidth } from '@/models/style/BorderModel'
import { IconSize } from '@/models/style/IconModel'
import { SizeValue, Unit } from '@/models/style/SizingModel'
import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty'

// Props definition
export interface ISpinnerProps {
    style?: {
        sizing?: SizeValue
        border?: IBorderProperty
    }
}

// Props Default Values definition
const props = withDefaults(defineProps<ISpinnerProps>(), {
    style: () => ({
        sizing: new SizeValue(IconSize.MD.value, Unit.PX),
        border: defaultBorder()
    })
});

// Reactive Properties definition
const cssStyle = ref<string>();
const componentProperty = reactive<IComponentProperty>({
    sizing: {width: props.style.sizing, height: props.style.sizing},
    border: props.style.border
})

// Watchter definition
watch(
    [() => props.style],
    () => {
        componentProperty.border = { ...defaultBorder(), ...props.style.border }
        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)

</script>

<script lang="ts">

/**  
 * Return the default border style for the spinner component
*/
const defaultBorder = (): IBorderProperty => ({
    borderWidth: BorderWidth.THICK,
    borderColor: Color.GRAY_1,
    borderTopColor: Color.WHITE,
    borderStyle: BorderStyle.SOLID,
    borderRadius: BorderRadius.CIRCLE
})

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