<template>
    <div :style="cssStyle" 
        @click="handleClickButton()" 
        @mouseover="handleHoverOnButton()"
        @mouseleave="handleHoverOffButton()"
    >
        <IconMdi v-if="shouldShowIcon" v-bind="getIconProperty"></IconMdi>
        <Txt v-if="shouldShowText" v-bind="getTextProperty"></Txt>
    </div>
</template>

<script setup lang="ts">

// Vue dependencies
import { computed, ref, watch } from 'vue'
import _ from 'lodash'

// Custom dependencies
import { type IComponentProperty, printStyle } from '@/interfaces/style/IComponentProperty'
import type { IIconMdiProps } from '@/components/shared/IconMdi.vue'
import { Color } from '@/models/style/ColorModel'
import { EventButton } from '@/models/components/EventModel'
import { FlexDisplay, Direction, AlignItems, JustifyContent, Wrap } from '@/models/style/FlexModel'
import { SizeValue, Unit } from '@/models/style/SizingModel'

// Components dependencies
import IconMdi from '@/components/shared/IconMdi.vue'
import Txt, { type ITextProps } from '@/components/shared/Txt.vue'
import { Cursor } from '@/models/style/CursorModel'

// Props definition
export interface IButtonProps {
    textProperty?: ITextProps,
    iconProperty?: IIconMdiProps,
    isButtonDisabled?: boolean,
    data?: Object | undefined,
    showIcon?: boolean,
    showText?: boolean,
    enableEvents?: EventButton[],
    hoverProperty?: {
        textProperty?: ITextProps,
        iconProperty?: IIconMdiProps
        style?: IComponentProperty
    },
    clickProperty?: {
        textProperty?: ITextProps,
        iconProperty?: IIconMdiProps
        style?: IComponentProperty
    },
    disabledProperty?: {
        textProperty?: ITextProps,
        iconProperty?: IIconMdiProps
        style?: IComponentProperty
    }
    style?: IComponentProperty
}

// Props Default Values definition
const props = withDefaults(defineProps<IButtonProps>(), {
    enableEvents: () => [EventButton.CLICK],
    showText: true,
    showIcon: true,
    isButtonDisabled: false,
    textProperty: () => ({
        text: 'Click Me',
        style: {
            text: {
                color: Color.WHITE,
                fontSize: new SizeValue(18, Unit.PX),
            }
        }
    }),
    style: () => defaultStyle(),    
})

// Reactive Properties definition
const cssStyle = ref<string>('')
const textButton = ref<ITextProps>(_.merge({}, props.textProperty))
const iconButton = ref<IIconMdiProps>(_.merge({}, props.iconProperty))
const componentProperty = ref<IComponentProperty>()

// Computed Properties definition
const shouldShowIcon = computed(() => props.showIcon && !!props.iconProperty)
const shouldShowText = computed(() => props.showText && !!props.textProperty)
const getTextProperty = computed(() => {
    if(props.isButtonDisabled && props.disabledProperty && props.disabledProperty?.textProperty){
       return _.merge({}, props.textProperty, props.disabledProperty.textProperty)
    }
    
    return  _.merge({}, textButton.value)
})
const getIconProperty = computed(() => {
    if(props.isButtonDisabled && props.disabledProperty && props.disabledProperty?.iconProperty){
       return _.merge({}, props.iconProperty, props.disabledProperty.iconProperty)
    }
    
    return  _.merge({}, iconButton.value)
})


// Watchter definition
watch(
    [() => props.style],
    () => {
        if (props.isButtonDisabled && props.disabledProperty) {
            componentProperty.value = _.merge({}, defaultStyle(), props.style, props.disabledProperty.style)
        }
        else {
            componentProperty.value = _.merge({}, defaultStyle(), props.style)
        }

        cssStyle.value = printStyle.call(componentProperty.value)
    },
    { immediate: true, deep: true }
)

// Emit Events definition
const emit = defineEmits<{
    (event: EventButton, data: Object | undefined): void
}>()

// Methods definitions
/**
 * Handle mouse click event of the button 
 */
const handleClickButton = () => {
    if (!props.isButtonDisabled) {
        if (props.clickProperty?.style) {
            componentProperty.value = _.merge({}, defaultStyle(), props.style, props.clickProperty.style)
            cssStyle.value = printStyle.call(componentProperty.value)
        }

        if (props.clickProperty?.textProperty) {
            textButton.value = _.merge({}, props.textProperty, props.clickProperty.textProperty)
        }

        if (props.clickProperty?.iconProperty) {
            iconButton.value = _.merge({}, props.iconProperty, props.clickProperty.iconProperty)
        }

        if (props.enableEvents?.includes(EventButton.CLICK)) {
            emit(EventButton.CLICK, props.data ?? undefined)
        }
    }
}

/**
 * Handle mouse hover on event of the button 
 */
const handleHoverOnButton = () => {
    if (!props.isButtonDisabled) {
        if (props.hoverProperty?.style) {
            componentProperty.value = _.merge({}, defaultStyle(), props.style, props.hoverProperty.style)
            cssStyle.value = printStyle.call(componentProperty.value)
        }

        if (props.hoverProperty?.textProperty) {
            textButton.value = _.merge({}, props.textProperty, props.hoverProperty.textProperty)
        }

        if (props.hoverProperty?.iconProperty) {
            iconButton.value = _.merge({}, props.iconProperty, props.hoverProperty.iconProperty)
        }

        if (props.enableEvents?.includes(EventButton.HOVER_ON)) {
            emit(EventButton.HOVER_ON, props.data ?? undefined)
        }
    }
}

/**
 * Handle mouse hover off event of the button 
 */
const handleHoverOffButton = () => {
    if (!props.isButtonDisabled) {

        componentProperty.value = _.merge(defaultStyle(), props.style)
        cssStyle.value = printStyle.call(componentProperty.value)

        textButton.value = _.merge({}, props.textProperty)
        iconButton.value = _.merge({}, props.iconProperty)

        if (props.enableEvents?.includes(EventButton.HOVER_OFF)) {
            emit(EventButton.HOVER_OFF, undefined)
        }
    }
}

</script>

<script lang="ts">

/**
 * Return the default style for the button
 */
const defaultStyle = (): IComponentProperty => ({
    background: {
        backgroundColor: Color.BLACK_5
    },
    sizing: {
        height: new SizeValue(50, Unit.PX),
        width: new SizeValue(150, Unit.PX),
        paddingTop: new SizeValue(8, Unit.PX),
        paddingBottom: new SizeValue(8, Unit.PX),
        paddingLeft: new SizeValue(32, Unit.PX),
        paddingRight: new SizeValue(32, Unit.PX)
    },
    flex: {
        display: FlexDisplay.FLEX,
        direction: Direction.ROW,
        align: AlignItems.CENTER,
        justify: JustifyContent.CENTER,
        gap: new SizeValue(5, Unit.PX),
        wrap: Wrap.NOWRAP,
    },
    border: {
        borderRadius: new SizeValue(10, Unit.PX)
    },
    pointer: {
        cursor: Cursor.POINTER
    }
})

</script>