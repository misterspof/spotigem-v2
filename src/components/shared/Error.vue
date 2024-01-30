<template>
    <div :style="cssStyle">
        <IconMdi v-bind="iconProperty"></IconMdi>
        <Txt v-bind="{text: errorMsg, style: {text: textProperty}}"></Txt>
    </div>
</template>

<script setup lang="ts">

// Vue dependecnies
import { ref, reactive, watch } from 'vue';

// Custom dependencies
import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty';
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty';
import type { ITextProperty } from '@/interfaces/style/ITextProperty';
import type { IIconMdiProps } from '@/components/shared/IconMdi.vue';
import { SizeNoUnit, SizeValue, Unit } from '@/models/style/SizingModel';
import { Color } from '@/models/style/ColorModel';
import { IconPathMdi } from '@/models/style/IconModel';
import { Display } from '@/models/style/LayoutModel';
import { AlignItems, Direction, JustifyContent, Wrap } from '@/models/style/FlexModel';

// Components dependencies
import Txt from '@/components/shared/Txt.vue';
import IconMdi from '@/components/shared/IconMdi.vue';
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty';
import { FontWeight } from '@/models/style/TextModel';
import type { IBackgroundProperty } from '@/interfaces/style/IBackgroundProperty';


// Props definition
export interface IErrorProps {
    errorMsg: string,
    textProperty?: ITextProperty,
    iconProperty?: IIconMdiProps,
    style?: {
        flex?: IFlexProperty,
        sizing?: ISizingProperty,
        background?: IBackgroundProperty
    }
}

// Props Default Values definition
const props = withDefaults(defineProps<IErrorProps>(), {
    iconProperty: () => defaultIcon(),
    textProperty: () => defaultText(),
    style: (): IComponentProperty  => ({
        flex: defaultFlex(),
    })
})

// Reactive Properties definition
const cssStyle = ref<string>('')
const componentProperty = reactive<IComponentProperty>({ 
    flex: props.style.flex,
})

//Watcher
watch(
    [() => props.style], 
    () =>{
        componentProperty.flex = {...defaultFlex(), ...props.style.flex}
        componentProperty.sizing = {...defaultSizing(), ...props.style.sizing}
        componentProperty.background = {...defaultBackground(), ...props.style.background}
        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)


</script>

<script lang="ts">

/**
 * Return the default flex property for the error
 */
const defaultFlex = (): IFlexProperty => ({
    display: Display.FLEX,
    direction: Direction.ROW,
    align: AlignItems.FLEX_START,
    justify: JustifyContent.FLEX_START,
    gap: new SizeValue(4, Unit.PX),
})

/**
 * Return the default sizing of the error message property for the error
 */
 const defaultSizing = (): ISizingProperty => ({
    width: new SizeValue(100, Unit.PRC),
})

/**
 * Return the default text property for the error
 */
const defaultText = (): ITextProperty => ({
    fontSize: new SizeValue(0.875, Unit.REM),
    color: Color.RED_ERROR,
    fontWeight: FontWeight.BOLD,
    lineHeight: new SizeValue(19, Unit.PX),
    letterSpacing: new SizeValue(0.3, Unit.PX)
})

/**
 * Return the default text property for the error
 */
 const defaultIcon = (): IIconMdiProps => ({
    iconPath: IconPathMdi.ALERT,
    size: new SizeNoUnit(19),
    color: Color.RED_ERROR
})

/**
 * Return the default background property for the error
 */
const defaultBackground = (): IBackgroundProperty => ({
    backgroundColor: Color.TRANSPARENT
})

</script>