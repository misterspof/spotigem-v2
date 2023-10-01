<template>
  <div :style="cssStyle">
    <img :width="style.width" :height="style.height" :src="src" >
  </div>
</template>

<script setup lang="ts">

// Vue dependencies
import { reactive, ref, watch } from 'vue';

// Custom dependencies
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty';
import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty';
import { BorderRadius } from '@/models/style/BorderModel';
import { Unit, SizeValue} from '@/models/style/SizingModel';

// Props definition
export interface IImageProps {
  src: string
  style?: {
    width?: number
    height?: number
    borderRadius?: BorderRadius | SizeValue,
    sizing?: ISizingProperty
  }
}

// Props Default Values definition
const props = withDefaults(defineProps<IImageProps>(), {
  style: (): Object => ({
    width: 50,
    height: 50,
    borderRadius: new SizeValue(0, Unit.PX),
    sizing: defaultSizing()
  })
})

// Reactive Properties definition
const cssStyle = ref<string>();
const componentProperty = reactive<IComponentProperty>({
  sizing: props.style.sizing
})

// Watchter definition
watch(
  [() => props.style],
  () => {
    componentProperty.sizing = { ...defaultSizing(), ...props.style.sizing }
    cssStyle.value = printStyle.call(componentProperty)
  },
  { immediate: true, deep: true }
)

</script>

<script lang="ts">

/**
 * Return the default sizing style property for the image
 */
const defaultSizing = (): ISizingProperty => ({
  padding: new SizeValue(0, Unit.PRC),
})

</script>