<template>
  <div :style="cssStyle">
    <img :width="style.width" :height="style.height" :src="src" >
  </div>
</template>

<script setup lang="ts">

// import vue libraries
import { reactive, ref, watch } from 'vue';

// import types
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty';
import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty';
import { BorderRadius } from '@/models/style/BorderModel';
import { Unit, SizeValue} from '@/models/style/SizingModel';

export interface IImageProps {
  src: string
  style?: {
    width?: number
    height?: number
    borderRadius?: BorderRadius | SizeValue,
    sizing?: ISizingProperty
  }
}

const props = withDefaults(defineProps<IImageProps>(), {
  style: (): Object => ({
    width: 50,
    height: 50,
    borderRadius: new SizeValue(0, Unit.PX),
    sizing: defaultSizing()
  })
})

const componentProperty = reactive<IComponentProperty>({
  sizing: props.style.sizing
})

const cssStyle = ref<string>();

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

const defaultSizing = (): ISizingProperty => ({
  padding: new SizeValue(0, Unit.PRC),
})

</script>