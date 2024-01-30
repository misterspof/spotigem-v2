<template>
    <div :style="cssStyle"> {{ text }} </div>
</template>

<script setup lang="ts">

// Vue dependencies
import { reactive, ref, watch } from 'vue';

// Custom dependencies
import type { ITextProperty } from '@/interfaces/style/ITextProperty';
import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty';
import { Color } from '@/models/style/ColorModel';
import { SizeValue, Unit } from '@/models/style/SizingModel';
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty';
import { TextAlign } from '@/models/style/TextModel';

// Props definition
export interface ITextProps {
    text?: string
    style?: {
        text?: ITextProperty,
        sizing?: ISizingProperty,
    }
}

// Props Default Values definition
const props = withDefaults(defineProps<ITextProps>(),{
    style: (): IComponentProperty => ({
        text: defaultText()
    })    
})

// Reactive Properties definition
const cssStyle = ref<string>()
const componentProperty = reactive<IComponentProperty>({
    text: props.style.text,
    sizing: props.style.sizing,
})

// Whatcher definition
watch(
  [() => props.style],
  () => {
    componentProperty.text = { ...defaultText(), ...props.style.text }
    componentProperty.sizing = { ...defaultSizing(), ...props.style.sizing }
    cssStyle.value = printStyle.call(componentProperty)
  },
  { immediate: true, deep: true }
)

</script>

<script lang="ts">

/**
 * Return default text style property for the txt
 */
const defaultText = (): ITextProperty => ({
    color: Color.BLACK,
    textAlign: TextAlign.LEFT,
    fontSize: new SizeValue(18, Unit.PX)
})

/**
 * Return default text style property for the txt
 */
 const defaultSizing = (): ISizingProperty => ({})

</script>