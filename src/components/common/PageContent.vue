<template>
  <div :style="cssStyle">
    <slot></slot>
  </div>
</template>

<script lang="ts">

const defaultFlex = (): IFlexProperty => ({
  display: FlexDisplay.FLEX,
  direction: Direction.COLUMN,
  align: AlignItems.CENTER,
  justify: JustifyContent.CENTER,
  gap: new SizeValue(15, Unit.PX),
  wrap: Wrap.NOWRAP,
})

const defaultSizing = (): ISizingProperty => ({
  width: new SizeValue(100, Unit.PRC),
  height: new SizeValue(100, Unit.PRC),
  paddingTop: new SizeValue(120, Unit.PX),
  paddingBottom: new SizeValue(95, Unit.PX),
})

const defaultBackground = (): IBackgroundProperty => ({
  backgroundColor: Color.WHITE,
})

const defaultBorder = (): IBorderProperty => ({
  borderRadius: new SizeValue(0, Unit.PX)
})

const defaultScroll = (): IScrollProperty => ({
  overflowX: 'hidden'
})

</script>

<script setup lang="ts">

// import models
import { Color } from '@/models/style/ColorModel';
import { AlignItems, Direction, FlexDisplay, JustifyContent, Wrap } from '@/models/style/FlexModel';
import { SizeValue, Unit } from '@/models/style/SizingModel';

// import types
import type { IBackgroundProperty } from '@/interfaces/style/IBackgroundProperty';
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty';
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty';
import type { IComponentProperty } from '@/interfaces/style/IComponentProperty';
import { printStyle } from '@/interfaces/style/IComponentProperty';
import { reactive, ref, watch } from 'vue';
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty';
import type { IScrollProperty } from '@/interfaces/style/IScrollProperty';
import { BorderRadius } from '@/models/style/BorderModel';

// Basic interface for page content layout
export interface IMainContentPageProps {
  style?: {
    flex?: IFlexProperty,
    sizing?: ISizingProperty,
    background?: IBackgroundProperty,
    border?: IBorderProperty,
    scroll?: IScrollProperty
  }
}

// Define style props, if no value is been passed the default values
// are assumed
const props = withDefaults(defineProps<IMainContentPageProps>(), {
  style: (): IComponentProperty => ({
    flex: defaultFlex(),
    sizing: defaultSizing(),
    background: defaultBackground(),
    border: defaultBorder()
  })
})

// This is a generic interface for setting up css properties
const componentProperty = reactive<IComponentProperty>({
  flex: props.style.flex,
  background: props.style.background,
  sizing: props.style.sizing,
  border: props.style.border,
  scroll: props.style.scroll
})

// Reppresent the cssStyle string generate by the print style method
const cssStyle = ref<string>();

// Watcher watch for style changes 
watch(
  [() => props.style],
  () => {
    componentProperty.flex = { ...defaultFlex(), ...props.style.flex }
    componentProperty.background = { ...defaultBackground(), ...props.style.background }
    componentProperty.sizing = { ...defaultSizing(), ...props.style.sizing }
    componentProperty.border = { ...defaultBorder(), ...props.style.border }
    componentProperty.scroll = { ...defaultScroll(), ...props.style.scroll }

    cssStyle.value = printStyle.call(componentProperty)
  },
  { immediate: true, deep: true }
)

</script>