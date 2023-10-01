<template>
  <div :style="cssStyle">
    <slot></slot>
  </div>
</template>
  
<script setup lang="ts">

// Vue dependencies
import { reactive, ref, watch } from 'vue';

// Custom dependencies
import type { IBackgroundProperty } from '@/interfaces/style/IBackgroundProperty';
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty';
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty';
import type { IComponentProperty } from '@/interfaces/style/IComponentProperty';
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty';
import type { IScrollProperty } from '@/interfaces/style/IScrollProperty';
import { printStyle } from '@/interfaces/style/IComponentProperty';
import { Color } from '@/models/style/ColorModel';
import { AlignItems, Direction, FlexDisplay, JustifyContent, Wrap } from '@/models/style/FlexModel';
import { SizeValue, Unit } from '@/models/style/SizingModel';

// Props definition
export interface IContentLayoutProps {
  style?: {
    flex?: IFlexProperty,
    sizing?: ISizingProperty,
    background?: IBackgroundProperty,
    border?: IBorderProperty,
    scroll?: IScrollProperty
  }
}

// Props Default Values definition
const props = withDefaults(defineProps<IContentLayoutProps>(), {
  style: (): IComponentProperty => ({
    flex: defaultFlex(),
    sizing: defaultSizing(),
    background: defaultBackground(),
    border: defaultBorder()
  })
})

// Reactive Properties definition
const cssStyle = ref<string>();
const componentProperty = reactive<IComponentProperty>({
  flex: props.style.flex,
  background: props.style.background,
  sizing: props.style.sizing,
  border: props.style.border,
  scroll: props.style.scroll
})

// Watchter definition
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

<script lang="ts">

/**
 * Return the default flex property for the content layout
 */
const defaultFlex = (): IFlexProperty => ({
  display: FlexDisplay.FLEX,
  direction: Direction.COLUMN,
  align: AlignItems.CENTER,
  justify: JustifyContent.CENTER,
  gap: new SizeValue(15, Unit.PX),
  wrap: Wrap.NOWRAP,
})

/**
 * Return the default sizing style property for the content layout
 */
const defaultSizing = (): ISizingProperty => ({
  width: new SizeValue(100, Unit.PRC),
  height: new SizeValue(100, Unit.PRC),
  paddingTop: new SizeValue(120, Unit.PX),
  paddingBottom: new SizeValue(95, Unit.PX),
})

/**
 * Return the default background style property for the content layout
 */
const defaultBackground = (): IBackgroundProperty => ({
  backgroundColor: Color.WHITE,
})

/**
 * Return the default border style property for the content layout
 */
const defaultBorder = (): IBorderProperty => ({
  borderRadius: new SizeValue(0, Unit.PX)
})

/**
 * Return the default scroll style property for the content layout
 */
const defaultScroll = (): IScrollProperty => ({
  overflowX: 'hidden'
})

</script>
