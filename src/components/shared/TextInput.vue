<template>
    <div :style="cssStyle">
        <Txt v-if="showLabel" v-bind="labelProperty"></Txt>
        <div :style="getInputContainerWidth">

            <!-- Lead icon (icon on the left of the input) -->
            <IconMdi v-if="isLeadIconVisible && leadIcon?.path" @click="handleClickLeadIcon"
                @mouseover="handleHoverOnLeadIcon" @mouseleave="handleHoverOffLeadIcon" :iconPath="leadIcon?.path"
                :color="leadIcon?.color" :style="cssStyleLeadIcon">
            </IconMdi>

            <input @focus="handleFocusInput" @blur="handleBlurInput" @input="handleTextInput" :type="props.type"
                v-model="textInput" :placeholder="getPlacehodlerText" :form="props.formId" autocomplete="given-name"
                :style="cssStyleInput">

            <!-- Tail icon (icon on the right of the input) -->
            <IconMdi v-if="isTailIconVisible && tailIcon?.path" @click="handleClickTailIcon"
                @mouseover="handleHoverOnTailIcon" @mouseleave="handleHoverOffTailIcon" :iconPath="tailIcon?.path"
                :color="tailIcon?.color" :style="cssStyleTailIcon">
            </IconMdi>
        </div>
        <Error v-if="showError" v-bind="errorProperty"></Error>
    </div>
</template>

<script setup lang="ts">

// Vue dependencies
import { computed, reactive, ref, watch } from 'vue'
import {v4 as uuidv4} from 'uuid'

// Custom dependencies
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty'
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty'
import type { IErrorProps } from './Error.vue'
import type { ITextProps } from '@/components/shared/Txt.vue'
import type { IBackgroundProperty } from '@/interfaces/style/IBackgroundProperty'
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty'
import type { ITextProperty } from '@/interfaces/style/ITextProperty'
import type { IPositionProperty } from '@/interfaces/style/IPositionProperty'
import type { ILinkProperty } from '@/interfaces/style/ILinkProperty'
import { Autocomplete } from '@/models/style/InputModel'
import { IconPathMdi } from '@/models/style/IconModel'
import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty'
import { InputType } from '@/models/components/TextInputModel'
import { Color } from '@/models/style/ColorModel'
import { AlignItems, Direction, FlexDisplay, JustifyContent } from '@/models/style/FlexModel'
import { SizeNoUnit, SizeValue, Unit } from '@/models/style/SizingModel'
import { FontFamily, FontWeight } from '@/models/style/TextModel'
import { BorderStyle } from '@/models/style/BorderModel'
import { EventIcon, EventInput } from '@/models/components/EventModel'

// Components dependencies
import Txt from '@/components/shared/Txt.vue'
import Error from '@/components/shared/Error.vue'
import IconMdi from '@/components/shared/IconMdi.vue'
import { Position } from '@/models/style/PositionModel'
import { Cursor } from '@/models/style/CursorModel'

// Props definition
export interface ITextInputProps {
    type?: InputType,
    formId?: string,
    autocomplete?: Autocomplete, 
    showLabel?: boolean,
    showError?: boolean,
    showLeadIcon?: boolean,
    showTailIcon?: boolean,
    showPlaceHolder?: boolean,
    labelProperty?: ITextProps,
    leadIconProperty?: {
        default?: { path?: IconPathMdi, color?: Color, size?: SizeNoUnit },
        click?: { path?: IconPathMdi, color?: Color, size?: SizeNoUnit },
        hover?: { path?: IconPathMdi, color?: Color, size?: SizeNoUnit },
        style?: { position?: IPositionProperty, link?: ILinkProperty },
        enableEvents?: EventIcon[]
    },
    tailIconProperty?: {
        default?: { path?: IconPathMdi, color?: Color, size?: SizeNoUnit },
        click?: { path?: IconPathMdi, color?: Color, size?: SizeNoUnit },
        hover?: { path?: IconPathMdi, color?: Color, size?: SizeNoUnit },
        style?: { position?: IPositionProperty, link?: ILinkProperty }
        enableEvents?: EventIcon[]
    },
    inputProperty?: {
        background?: IBackgroundProperty,
        sizing?: ISizingProperty,
        border?: IBorderProperty,
        text?: ITextProperty,
        focus?: { border?: IBorderProperty }
    },
    placeholderProperty?: ITextProps,
    errorProperty?: IErrorProps,
    style?: {
        flex?: IFlexProperty,
        sizing?: ISizingProperty
    },
    enableEvents?: EventInput[]
}

// Props Default Values definition
const props = withDefaults(defineProps<ITextInputProps>(), {
    type: InputType.TEXT,
    formId: uuidv4(),
    autocomplete: Autocomplete.ON,
    showLabel: true,
    showError: false,
    showLeadIcon: true,
    showTailIcon: true,
    showPlaceHolder: true,
    enableEvents: () => [EventInput.INPUT, EventInput.FOCUS, EventInput.BLUR],
    labelProperty: () => defaultLabelProperty(),
    leadIconProperty: () => ({
        enableEvents: [],
        style: defaultLeadIconProperty()
    }),
    tailIconProperty: () => ({
        enableEvents: [],
        style: defaultTailIconProperty()
    }),
    inputProperty: () => defaultInputProperty(),
    placeholderProperty: () => defaultPlaceHolderProperty(),
    errorProperty: () => ({ errorMsg: 'Invalid input' }),
    style: (): IComponentProperty => ({
        flex: defaultFlex(),
        sizing: defaultSizing()
    })
})

// Reactive Properties definition
const textInput = ref<string>('')
const leadIcon = ref(props.leadIconProperty.default)
const tailIcon = ref(props.tailIconProperty.default)
const isLeadIconClick = ref<boolean>(false)
const isTailIconClick = ref<boolean>(false)
const cssStyle = ref<string>('')
const cssStyleInput = ref<string>('')
const cssStyleLeadIcon = ref<string>('')
const cssStyleTailIcon = ref<string>('')
const leadIconComponentProperty = reactive<IComponentProperty>({
    position: props.leadIconProperty.style?.position,
    link: props.leadIconProperty.style?.link
})
const tailIconComponentProperty = reactive<IComponentProperty>({
    position: props.tailIconProperty.style?.position,
    link: props.tailIconProperty.style?.link
})
const inputComponentProperty = reactive<IComponentProperty>({
    background: props.inputProperty.background,
    sizing: props.inputProperty.sizing,
    border: props.inputProperty.border,
    text: props.inputProperty.text
})
const componentProperty = reactive<IComponentProperty>({
    flex: props.style.flex,
    sizing: props.style.sizing,
})

// Computed Properties definition
const showLabel = computed(() => props.showLabel && props.labelProperty)
const showError = computed(() => props.showError && props.errorProperty)
const getInputPadding = computed((): ISizingProperty => ({
    paddingLeft: props.showLeadIcon && props.leadIconProperty.default ? new SizeValue(40, Unit.PX) : new SizeValue(10, Unit.PX),
    paddingRight: props.showTailIcon && props.tailIconProperty.default ? new SizeValue(46, Unit.PX) : new SizeValue(16, Unit.PX)
}))
const getInputBorder = computed((): IBorderProperty => ({
    borderColor: props.showError ? Color.RED_ERROR : props.inputProperty.border?.borderColor
}))
const getPlacehodlerText = computed((): string => props.showPlaceHolder ? props.placeholderProperty.text : '')
const isLeadIconVisible = computed(() => props.showLeadIcon && props.leadIconProperty?.default)
const isTailIconVisible = computed(() => props.showTailIcon && props.tailIconProperty?.default)
const getPlaceHolderClass = computed(() => props.showPlaceHolder ? '::placeholder':'')
const getInputContainerWidth = computed(() => 'width: ' + props.inputProperty.sizing?.width + '; position: relative')

// Watchter for the style of the component
watch(
    [() => props.style],
    () => {
        componentProperty.flex = { ...defaultFlex(), ...props.style.flex }
        componentProperty.sizing = { ...defaultSizing(), ...props.style.sizing }
        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)

// Watcher for the style of the input
watch(
    [() => props.inputProperty],
    () => {
        inputComponentProperty.background = { ...defaultInputProperty().background, ...props.inputProperty.background }
        inputComponentProperty.sizing = { ...defaultInputProperty().sizing, ...props.inputProperty.sizing, ...getInputPadding.value }
        inputComponentProperty.border = { ...defaultInputProperty().border, ...props.inputProperty.border, ...getInputBorder.value }
        inputComponentProperty.text = { ...defaultInputProperty().text, ...props.inputProperty.text }
        cssStyleInput.value = printStyle.call(inputComponentProperty)
    },
    { immediate: true, deep: true }
)

// Watcher for the style of the error
watch(
    [() => props.showError],
    () => {
        inputComponentProperty.border = { ...defaultInputProperty().border, ...props.inputProperty.border, ...getInputBorder.value }
        cssStyleInput.value = printStyle.call(inputComponentProperty)
    },
    { immediate: true, deep: true }
)

// Watcher for the style of the lead icon
watch(
    [() => props.leadIconProperty],
    () => {
        leadIconComponentProperty.position = { ...defaultLeadIconProperty().position, ...props.leadIconProperty.style?.position }
        leadIconComponentProperty.link = { ...defaultLeadIconProperty().link, ...props.leadIconProperty.style?.link }
        inputComponentProperty.sizing = { ...defaultInputProperty().sizing, ...props.inputProperty.sizing, ...getInputPadding.value }
        cssStyleLeadIcon.value = printStyle.call(leadIconComponentProperty)
        cssStyleInput.value = printStyle.call(inputComponentProperty)
    },
    { immediate: true, deep: true }
)

// Watcher for the style of the tail icon
watch(
    [() => props.tailIconProperty],
    () => {
        tailIconComponentProperty.position = { ...defaultTailIconProperty().position, ...props.tailIconProperty.style?.position }
        tailIconComponentProperty.link = { ...defaultTailIconProperty().link, ...props.tailIconProperty.style?.link }
        inputComponentProperty.sizing = { ...defaultInputProperty().sizing, ...props.inputProperty.sizing, ...getInputPadding.value }
        cssStyleTailIcon.value = printStyle.call(tailIconComponentProperty)
        cssStyleInput.value = printStyle.call(inputComponentProperty)
    },
    { immediate: true, deep: true }
)

// Emit Events definition
const emit = defineEmits<{
    (event: EventInput, data: Object | undefined): void,
    (event: EventIcon, data: Object | undefined): void
}>()

/**
 * Handle focus event on input 
 */
const handleFocusInput = () => {
    if (props.enableEvents.includes(EventInput.FOCUS)) {
        if (props.inputProperty.focus && !props.showError) {
            inputComponentProperty.border = { ...defaultInputProperty().border, ...{ ...defaultInputProperty().focus.border, ...props.inputProperty.focus.border } }
            cssStyleInput.value = printStyle.call(inputComponentProperty)
        }
        emit(EventInput.FOCUS, undefined)
    }
}

/**
 * Handle text event on input 
 */
const handleTextInput = (inputEvent: Event) => {
    if (props.enableEvents.includes(EventInput.INPUT)) {
        const data = (inputEvent.target as HTMLInputElement).value
        emit(EventInput.INPUT, data)
    }
}

/**
 * Handle blur event on input
 */
const handleBlurInput = () => {
    if (props.enableEvents.includes(EventInput.BLUR)) {
        inputComponentProperty.border = { ...defaultInputProperty().border, ...props.inputProperty.border, ...getInputBorder.value }
        cssStyleInput.value = printStyle.call(inputComponentProperty)
        emit(EventInput.INPUT, undefined)
    }
}

/**
 * Handle click event on lead icon
 */
const handleClickLeadIcon = () => {
    if (props.leadIconProperty.enableEvents?.includes(EventIcon.CLICK_LEAD_ICON)) {
        if (props.leadIconProperty.default && props.leadIconProperty.click) {
            leadIcon.value = isLeadIconClick.value ?
                { ...props.leadIconProperty.default } :
                { ...props.leadIconProperty.default, ...props.leadIconProperty.click }
        }
        isLeadIconClick.value = !isLeadIconClick.value
        emit(EventIcon.CLICK_LEAD_ICON, undefined)
    }
}

/**
 * Handle hover on lead icon
 */
const handleHoverOnLeadIcon = () => {
    if (props.leadIconProperty.enableEvents?.includes(EventIcon.HOVER_ON_LEAD_ICON)) {
        if (props.leadIconProperty.default && props.leadIconProperty.hover) {
            if (!isLeadIconClick.value) {
                leadIcon.value = { ...leadIcon.value, ...props.leadIconProperty.hover }
            }
        }
        emit(EventIcon.HOVER_ON_LEAD_ICON, undefined)
    }
}

/**
 * Hadle hover off on lead icon
 */
const handleHoverOffLeadIcon = () => {
    if (props.leadIconProperty.enableEvents?.includes(EventIcon.HOVER_OFF_LEAD_ICON)) {
        if (isLeadIconClick.value) {
            leadIcon.value = { ...props.leadIconProperty.default, ...props.leadIconProperty.click }
        }
        else {
            leadIcon.value = { ...props.leadIconProperty.default }
        }
        emit(EventIcon.HOVER_OFF_LEAD_ICON, undefined)
    }
}

/**
 * Handle click event on tail icon
 */
const handleClickTailIcon = () => {
    if (props.tailIconProperty.enableEvents?.includes(EventIcon.CLICK_TAIL_ICON)) {
        if (props.tailIconProperty.default && props.tailIconProperty.click) {
            tailIcon.value = isTailIconClick.value ?
                { ...props.tailIconProperty.default } :
                { ...props.tailIconProperty.default, ...props.tailIconProperty.click }
        }
        isTailIconClick.value = !isTailIconClick.value
        emit(EventIcon.CLICK_TAIL_ICON, undefined)
    }
}

/**
 * Handle hover on tail icon
 */
const handleHoverOnTailIcon = () => {
    if (props.tailIconProperty.enableEvents?.includes(EventIcon.HOVER_ON_TAIL_ICON)) {
        if (props.tailIconProperty.default && props.tailIconProperty.hover) {
            if (!isTailIconClick.value) {
                tailIcon.value = { ...tailIcon.value, ...props.tailIconProperty.hover }
            }
        }
        emit(EventIcon.HOVER_ON_TAIL_ICON, undefined)
    }
}

/**
 * Hadle hover off on tail icon
 */
const handleHoverOffTailIcon = () => {
    if (props.tailIconProperty.enableEvents?.includes(EventIcon.HOVER_OFF_TAIL_ICON)) {
        if (isTailIconClick.value) {
            tailIcon.value = { ...props.tailIconProperty.default, ...props.tailIconProperty.click }
        }
        else {
            tailIcon.value = { ...props.tailIconProperty.default }
        }
        emit(EventIcon.HOVER_OFF_TAIL_ICON, undefined)
    }
}

</script>

<script lang="ts">

/**
 * Return the default flex property for the text input
 */
const defaultFlex = (): IFlexProperty => ({
    display: FlexDisplay.FLEX,
    direction: Direction.COLUMN,
    align: AlignItems.FLEX_START,
    justify: JustifyContent.FLEX_START,
    gap: new SizeValue(10, Unit.PX),
})


/**
 * Return the default sizing style property for the text input
 */
const defaultSizing = (): ISizingProperty => ({
    width: new SizeValue(324, Unit.PX),
})

/**
 * Return the default property for the label
 */
const defaultLabelProperty = (): ITextProps => ({
    text: "Input label",
    style: {
        text: {
            color: Color.WHITE,
            fontSize: new SizeValue(0.875, Unit.REM),
            fontWeight: FontWeight.BOLD
        }
    }
})

/**
 * Return the default style property for the input component
 */
const defaultInputProperty = () => ({
    background: {
        backgroundColor: Color.INHERIT
    },
    sizing: {
        width: new SizeValue(100, Unit.PRC),
        height: new SizeValue(48, Unit.PX),
        paddingTop: new SizeValue(8, Unit.PX),
        paddingBottom: new SizeValue(8, Unit.PX)
    },
    border: {
        borderRadius: new SizeValue(4, Unit.PX),
        borderStyle: BorderStyle.SOLID,
        borderColor: Color.BLACK_3,
        borderWidth: new SizeValue(2, Unit.PX)
    },
    text: {
        color: Color.WHITE,
        fontFamily: FontFamily.SPOTIGEM,
        fontSize: new SizeValue(1, Unit.REM),
        fontWeight: new SizeNoUnit(400)
    },
    focus: {
        border: {
            borderColor: Color.WHITE,
            borderWidth: new SizeValue(2, Unit.PX)
        }
    }

})

/**
 * Return the default lead icon property
 */
const defaultLeadIconProperty = (): IComponentProperty => ({
    position: {
        position: Position.ABSOLUTE,
        top: new SizeValue(25, Unit.PRC),
        left: new SizeValue(10, Unit.PX)
    },
    link: {
        cursor: Cursor.POINTER
    }
})

/**
 * Return the default tail icon property
 */
const defaultTailIconProperty = (): IComponentProperty => ({
    position: {
        position: Position.ABSOLUTE,
        top: new SizeValue(25, Unit.PRC),
        right: new SizeValue(10, Unit.PX)
    },
    link: {
        cursor: Cursor.POINTER
    }
})

/**
 * Return the default placeholder property
 */
const defaultPlaceHolderProperty = (): ITextProps => ({
    text: 'Enter some text...',
    style: {
        text: {
            color: Color.GRAY_4,
            opacity: new SizeNoUnit(0.8)
        }
    }
})

</script>


<style scoped>

::placeholder {
    color: v-bind('props.placeholderProperty.style?.text?.color');
    opacity: v-bind('props.placeholderProperty.style?.text?.opacity');
}

::-ms-input-placeholder {
    color: v-bind('props.placeholderProperty.style?.text?.color');
    opacity: v-bind('props.placeholderProperty.style?.text?.opacity');
}


</style>