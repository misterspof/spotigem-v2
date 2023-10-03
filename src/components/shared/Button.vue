<template>
    <div class="login-button" :style="cssStyle" @click="handleClickButton()" @mouseover="handleHoverOnButton()"
        @mouseleave="handleHoverOffButton()">
        <IconMdi v-if="shouldShowIcon" v-bind="getIconButton"></IconMdi>
        <Txt v-if="shouldShowText" v-bind="getTextButton"></Txt>
    </div>
</template>

<script setup lang="ts">

// Vue dependencies
import { computed, reactive, ref, watch } from 'vue'

// Custom dependencies
import type { IBackgroundProperty } from '@/interfaces/style/IBackgroundProperty'
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty'
import { type IComponentProperty, printStyle } from '@/interfaces/style/IComponentProperty'
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty'
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty'
import type { IIconMdiProps } from '@/components/shared/IconMdi.vue'
import { Color } from '@/models/style/ColorModel'
import { EventButton } from '@/models/components/EventModel'
import { FlexDisplay, Direction, AlignItems, JustifyContent, Wrap } from '@/models/style/FlexModel'
import { SizeValue, Unit } from '@/models/style/SizingModel'

// Components dependencies
import IconMdi from '@/components/shared/IconMdi.vue'
import Txt, { type ITextProps } from '@/components/shared/Txt.vue'
import { FontWeight } from '@/models/style/TextModel'

// Props definition
export interface IButtonProps {
    textProperty: ITextProps,
    iconProperty?: IIconMdiProps,
    isButtonDisabled?: boolean,
    data?: Object | undefined,
    showIcon?: boolean,
    showText?: boolean,
    enableEvents?: EventButton[],
    hoverProperty?: {
        textProperty?: ITextProps,
        iconProperty?: IIconMdiProps
        background?: IBackgroundProperty
    },
    clickProperty?: {
        textProperty?: ITextProps,
        iconProperty?: IIconMdiProps
        background?: IBackgroundProperty
    },
    disabledProperty?: {
        textProperty?: ITextProps,
        iconProperty?: IIconMdiProps
        background?: IBackgroundProperty
    }
    style?: {
        flex?: IFlexProperty,
        sizing?: ISizingProperty,
        background?: IBackgroundProperty,
        border?: IBorderProperty,
    }
}

// Props Default Values definition
const props = withDefaults(defineProps<IButtonProps>(), {
    textProperty: () => defatulText(),
    showText: true,
    showIcon: true,
    isButtonDisabled: false,
    hoverProperty: () => ({
        textProperty: {
            text: defatulText().text,
            style: {
                text: { ...defatulText().style?.text, ...{ color: Color.WHITE, fontWeight: FontWeight.LIGHT } }
            }
        },
    }),
    disabledProperty: () => ({
        textProperty: {
            text: defatulText().text,
            style: {
                text: { ...defatulText().style?.text, ...{ color: Color.GRAY}}
            },
        },
        background: { backgroundColor: Color.BLACK_3 }
    }),
    enableEvents: () => [EventButton.CLICK],
    style: (): Object | IComponentProperty => ({
        flex: defaultFlex(),
        sizing: defaultSizing(),
        background: defaultBackground(),
        border: defaultBorder(),
    })
})

// Reactive Properties definition
const cssStyle = ref<string>('')
const textButton = ref<ITextProps>()
const iconButton = ref<IIconMdiProps>()
const componentProperty = reactive<IComponentProperty>({
    flex: props.style.flex,
    background: props.style.background,
    sizing: props.style.sizing,
    border: props.style.border,
})

// Computed Properties definition
const shouldShowIcon = computed(() => props.showIcon && !!props.iconProperty)
const shouldShowText = computed(() => props.showText && !!props.textProperty)
const getTextButton = computed(() => {
    if (props.isButtonDisabled && props.disabledProperty?.textProperty) {
        return { ...props.textProperty, ...props.disabledProperty.textProperty }
    }
    if (!props.isButtonDisabled && textButton.value != undefined) {
        return textButton.value
    }
    return props.textProperty
}
)
const getIconButton = computed(() => {
    if (props.isButtonDisabled && props.disabledProperty?.iconProperty)
        return { ...props.iconProperty, ...props.disabledProperty.iconProperty }

    if (!props.isButtonDisabled && iconButton.value != undefined)
        return iconButton.value

    if (props.iconProperty) return props.iconProperty

    return { iconPath: '' };
})
// Watchter definition
watch(
    [() => props.style],
    () => {
        componentProperty.flex = { ...defaultFlex(), ...props.style.flex }
        componentProperty.sizing = { ...defaultSizing(), ...props.style.sizing }
        componentProperty.background = {
            ...defaultBackground(),
            ...props.style.background,
            ...disabledButtonProperty(props.isButtonDisabled, props.disabledProperty?.background)
        }
        componentProperty.border = { ...defaultBorder(), ...props.style.border }
        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)

// Emit Events definition
const emit = defineEmits<{
    (event: EventButton, data: Object | undefined): void
}>()

// Methods definition

/**
 * Handle mouse click event of the button 
 */
const handleClickButton = () => {
    if (!props.isButtonDisabled) {
        if (componentProperty.background?.backgroundColor && props.clickProperty?.background?.backgroundColor) {
            componentProperty.background.backgroundColor = props.clickProperty?.background?.backgroundColor
            cssStyle.value = printStyle.call(componentProperty)
        }

        if (props.clickProperty?.textProperty) {
            textButton.value = { ...props.textProperty, ...props.clickProperty.textProperty }
        }

        if (props.clickProperty?.iconProperty) {
            iconButton.value = { ...props.iconProperty, ...props.clickProperty.iconProperty }
        }

        if (props.enableEvents?.includes(EventButton.CLICK)) {
            emit(EventButton.CLICK, props.data)
        }
    }
}

/**
 * Handle mouse hover on event of the button 
 */
const handleHoverOnButton = () => {
    if (!props.isButtonDisabled) {
        if (componentProperty.background?.backgroundColor && props.hoverProperty?.background?.backgroundColor) {
            componentProperty.background.backgroundColor = props.hoverProperty?.background?.backgroundColor
            cssStyle.value = printStyle.call(componentProperty)
        }

        if (props.hoverProperty?.textProperty) {
            textButton.value = { ...props.textProperty, ...props.hoverProperty.textProperty }
        }

        if (props.hoverProperty?.iconProperty) {
            iconButton.value = { ...props.iconProperty, ...props.hoverProperty.iconProperty }
        }

        if (props.enableEvents?.includes(EventButton.HOVER_ON)) {
            emit(EventButton.HOVER_ON, props.data)
        }
    }
}
/**
 * Handle mouse hover off event of the button 
 */
const handleHoverOffButton = () => {
    if (!props.isButtonDisabled) {
        if (componentProperty.background?.backgroundColor) {
            componentProperty.background.backgroundColor = defaultBackground().backgroundColor
            cssStyle.value = printStyle.call(componentProperty)
        }
        textButton.value = undefined
        iconButton.value = undefined

        if (props.enableEvents?.includes(EventButton.HOVER_OFF)) {
            emit(EventButton.HOVER_OFF, undefined)
        }
    }
}

</script>

<script lang="ts">

/**
 * Return the default flex button for the button
 */
const defaultFlex = (): IFlexProperty => ({
    display: FlexDisplay.FLEX,
    direction: Direction.ROW,
    align: AlignItems.CENTER,
    justify: JustifyContent.CENTER,
    gap: new SizeValue(5, Unit.PX),
    wrap: Wrap.NOWRAP,
})

/**
 * Return the default sizing property for the button
 */
const defaultSizing = (): ISizingProperty => ({
    height: new SizeValue(50, Unit.PX),
    width: new SizeValue(150, Unit.PX),
    paddingTop: new SizeValue(8, Unit.PX),
    paddingBottom: new SizeValue(8, Unit.PX),
    paddingLeft: new SizeValue(32, Unit.PX),
    paddingRight: new SizeValue(32, Unit.PX)
})

/**
 * Return the default border property for the button
 */
const defaultBorder = (): IBorderProperty => ({
    borderRadius: new SizeValue(10, Unit.PX)
})

/**
 * Return the default text property for the button
 */
const defatulText = (): ITextProps => ({
    text: 'Click Me',
    style: {
        text: {
            color: Color.WHITE,
            fontSize: new SizeValue(20, Unit.PX),
        }
    }
})

/**
 * Return the default background property for the button
 */
 const defaultBackground = (): IBackgroundProperty => ({
    backgroundColor: Color.BLACK
})


/**
 * Return the selected style property if the item has been selected
 * @param isSelected - If the item is selected or not
 * @param selectedItemBackground - The style property of the selected item
 */
const disabledButtonProperty = (
    isButtonDisabled: boolean,
    disabledButtonBackgroundProperty: IBackgroundProperty | undefined): IBackgroundProperty | undefined => {
    if (isButtonDisabled) {
        return { ...disabledButtonBackgroundProperty }
    }
}

</script>


<style scoped>
.login-button {
    cursor: pointer
}
</style>