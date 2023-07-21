<template>
    <div :style="cssStyle"> {{ text }} </div>
</template>


<script setup lang="ts">

import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty';
import type { ITextProperty } from '@/interfaces/style/ITextProperty';
import { Color } from '@/models/style/ColorModel';
import { SizeValue, Unit } from '@/models/style/SizingModel';
import { reactive, ref, watch } from 'vue';

export interface ITextProps {
    text: string
    style?: {
        text?: ITextProperty
    }
}

const props = withDefaults(defineProps<ITextProps>(),{
    style: (): IComponentProperty => ({
        text: defaultText()
    })    
})

const componentProperty = reactive<IComponentProperty>({
    text: props.style.text
})

const cssStyle = ref<string>()

watch(
  [() => props.style],
  () => {
    componentProperty.text = { ...defaultText(), ...props.style.text }
    cssStyle.value = printStyle.call(componentProperty)
  },
  { immediate: true, deep: true }
)

</script>

<script lang="ts">

const defaultText = (): ITextProperty => ({
    color: Color.BLACK,
    fontSize: new SizeValue(18, Unit.PX)
})

</script>