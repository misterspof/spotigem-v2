<template>
    <div :style="cssStyle" @click="handleClickItem()" @mouseover="handleHoverOnItem()" @mouseleave="handleHoverOffItem()">
        <IconMdi v-if="shouldShowIcon" v-bind="getIconItem" ></IconMdi>
        <Txt v-if="shouldShowText" v-bind="getTextItem"></Txt>
    </div>
</template>

<script setup lang="ts">


// Import vue and other dependencies
import { computed, reactive, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

// Import custom dependencies
import type { IComponentProperty } from '@/interfaces/style/IComponentProperty'
import type { IIconMdi } from '@/components/shared/IconMdi.vue'
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty'
import type { IBackgroundProperty } from '@/interfaces/style/IBackgroundProperty'
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty'
import type { ILinkProperty } from '@/interfaces/style/ILinkProperty'
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty'
import type { ITextProps } from '@/components/shared/Txt.vue';
import { Cursor } from '@/models/style/CursorModel';
import { Color } from '@/models/style/ColorModel';
import { EventItem } from '@/models/components/EventModel';
import { printStyle } from '@/interfaces/style/IComponentProperty'
import { AlignItems, Direction, FlexDisplay, JustifyContent, Wrap } from '@/models/style/FlexModel';
import { SizeValue, Unit } from '@/models/style/SizingModel';
 
// Import components
import IconMdi from '@/components/shared/IconMdi.vue';
import Txt from '@/components/shared/Txt.vue';

// Component props
export interface IItemProps {
    textProperty: ITextProps,
    iconProperty?: IIconMdi,
    isItemSelected?: boolean,
    data?: Object
    showIcon?: boolean,
    showText?: boolean,
    linkUrl?: string,
    enableEvents?: EventItem[]
    hoverProperty?: {
        textProperty?: ITextProps,
        iconProperty?: IIconMdi
        background?: IBackgroundProperty
    },
    clickProperty?: {
        textProperty?: ITextProps,
        iconProperty?: IIconMdi
        background?: IBackgroundProperty
    },
    selectedItemProperty?:{
        textProperty?: ITextProps,
        iconProperty?: IIconMdi
        background?: IBackgroundProperty
    }
    style?: {
        flex?: IFlexProperty,
        sizing?: ISizingProperty,
        link?: ILinkProperty,
        background?: IBackgroundProperty,
        border?: IBorderProperty
    }
}

// Components default values
const props = withDefaults(defineProps<IItemProps>(), {
    isItemSelected: false,
    showIcon: true,
    showText: true,
    enableEvents: () => [EventItem.CLICK],
    style: (): Object | IComponentProperty => ({
        flex: defaultFlex(),
        sizing: defaultSizing(),
        link: defaultLinkProperty(),
        background: defaultBackground(),
        border: defaultBorder()
    })
})

// Variables and reactive properties
const router = useRouter()
const cssStyle = ref<string>('')
const textItem = ref<ITextProps>()
const iconItem = ref<IIconMdi>()
const componentProperty = reactive<IComponentProperty>({ 
    flex: props.style.flex,
    sizing: props.style.sizing,
    link: props.style.link,
    background: {backgroundColor: Color.TRANSPARENT},
    border: props.style.border
})

// Events emit definition: Define the possible events that the component will trigger
const emit = defineEmits<{
    (event: EventItem, data: Object|undefined): void,
}>()

// Computed properties: React when one of his properties change
const shouldShowIcon = computed(() => props.showIcon && !!props.iconProperty);
const shouldShowText = computed(() => props.showText);
const getTextItem = computed(() => {
        if(props.isItemSelected && props.selectedItemProperty?.textProperty){
            return {...props.textProperty, ...props.selectedItemProperty.textProperty}
        }
        if(!props.isItemSelected && textItem.value != undefined ){
            return textItem.value
        }
        return props.textProperty
    }
)

const getIconItem = computed(() => {

    if(props.isItemSelected && props.selectedItemProperty?.iconProperty)
       return {...props.iconProperty, ...props.selectedItemProperty.iconProperty}
    
    if(!props.isItemSelected && iconItem.value != undefined )
        return iconItem.value
    
    if(props.iconProperty) return props.iconProperty
    
    return { iconPath: ''};
})

// Watchter: observe nested style properties forcing style prints
watch(
    [() => props.style],
    () => {
        componentProperty.flex = { ...defaultFlex(), ...props.style.flex }
        componentProperty.sizing = {...defaultSizing(), ...props.style.sizing}
        componentProperty.link = { ...defaultLinkProperty(), ...props.style.link}
        componentProperty.background = {...defaultBackground(), ...props.style.background, ...selecteItemProperty(props.isItemSelected, props.selectedItemProperty?.background)}
        componentProperty.border = {...defaultBorder(), ...props.style.border}
        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)


// Methods

// Handle the event when the mouse click on item
const handleClickItem = () => {
    
    if (componentProperty.background?.backgroundColor)
        componentProperty.background.backgroundColor = props.hoverProperty?.background?.backgroundColor
    
    if (props.linkUrl) { router.push(props.linkUrl) }

    if(props.enableEvents.includes(EventItem.CLICK))
        emit(EventItem.CLICK, props.data)
}

// Handle the event whene the mouse go over on item
const handleHoverOnItem = () => {
    if(!props.isItemSelected){
        if (componentProperty.background?.backgroundColor){
            componentProperty.background.backgroundColor = props.hoverProperty?.background?.backgroundColor
            cssStyle.value = printStyle.call(componentProperty)
        }
        if(props.hoverProperty?.textProperty){
            textItem.value = {...props.textProperty, ...props.hoverProperty.textProperty}
        }
        if(props.hoverProperty?.iconProperty){
            iconItem.value = {...props.iconProperty, ...props.hoverProperty.iconProperty}
        }
    }
    if(props.enableEvents.includes(EventItem.HOVER_ON))
        emit(EventItem.HOVER_ON, props.data)
}

// Handle event when mouse go off from an item
const handleHoverOffItem = () => {
    if(!props.isItemSelected){
        if (componentProperty.background?.backgroundColor){
            componentProperty.background.backgroundColor = defaultBackground().backgroundColor
            cssStyle.value = printStyle.call(componentProperty)
        }
        textItem.value = undefined
        iconItem.value = undefined
    }

    if(props.enableEvents.includes(EventItem.HOVER_OFF))
        emit(EventItem.HOVER_OFF, props.data)
}
</script>

<script lang="ts">

// Default flex style for the item
const defaultFlex = (): IFlexProperty => ({
    display: FlexDisplay.FLEX,
    direction: Direction.ROW,
    align: AlignItems.CENTER,
    justify: JustifyContent.FLEX_START,
    gap: new SizeValue(10, Unit.PX),
    wrap: Wrap.NOWRAP,
})

// Default background style for the item
const defaultBackground = (): IBackgroundProperty => ({
    backgroundColor: Color.INHERIT
})

// Default border style for the item
const defaultBorder = (): IBorderProperty => ({
    borderRadius: new SizeValue(0, Unit.PX)
})

// Default sizing style for the item
const defaultSizing = (): ISizingProperty => ({
    width: new SizeValue(100, Unit.PRC),
    padding: new SizeValue(8, Unit.PX)
})

// Default sizing style for the item
const defaultLinkProperty = (): ILinkProperty => ({
    cursor: Cursor.DEFAULT
})


const selecteItemProperty = (isSelected: boolean, selectedItemBackground: IBackgroundProperty|undefined): IBackgroundProperty|undefined => {
    if(isSelected) {
        return {...selectedItemBackground}
    }
}


</script>
