<template>
    <div class="spinner-animation" :style="cssStyle"></div>
</template>

<script lang="ts">

const defaultSizing = (): ISizingProperty => ({
    height: new SizeValue(IconSize.MD.value, Unit.PX),
    width: new SizeValue(IconSize.MD.value, Unit.PX)
})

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
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty'
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty'

export interface ISpinnerProps {
    style?: {
        sizing?: ISizingProperty
        border?: IBorderProperty
    }
}

const props = withDefaults(defineProps<ISpinnerProps>(), {
    style: (): IComponentProperty => ({
        sizing: defaultSizing(),
        border: defaultBorder()
    })
});

const componentProperty = reactive<IComponentProperty>({
    sizing: props.style.sizing,
    border: props.style.border
})

const cssStyle = ref<string>();

watch(
    [() => props.style],
    () => {
        componentProperty.sizing = { ...defaultSizing(), ...props.style.sizing }
        componentProperty.border = { ...defaultBorder(), ...props.style.border }
        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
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