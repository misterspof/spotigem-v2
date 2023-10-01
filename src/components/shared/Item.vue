<template>
    <div :style="cssStyle" @click="handleClickItem()" @mouseover="handleHoverOnItem()" @mouseleave="handleHoverOffItem()">
        <IconMdi v-if="shouldShowIcon" v-bind="getIconItem" ></IconMdi>
        <Txt v-if="shouldShowText" v-bind="getTextItem"></Txt>
    </div>
</template>

<script setup lang="ts">

// Vue dependencies
import { computed, reactive, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

// Custom dependencies
import type { IComponentProperty } from '@/interfaces/style/IComponentProperty'
import type { IIconMdiProps } from '@/components/shared/IconMdi.vue'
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
 
// Components dependencies
import IconMdi from '@/components/shared/IconMdi.vue';
import Txt from '@/components/shared/Txt.vue';

// Props definition
export interface IItemProps {
    textProperty: ITextProps,
    iconProperty?: IIconMdiProps,
    isItemSelected?: boolean,
    data?: Object | undefined
    showIcon?: boolean,
    showText?: boolean,
    linkUrl?: string,
    enableEvents?: EventItem[]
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
    selectedItemProperty?:{
        textProperty?: ITextProps,
        iconProperty?: IIconMdiProps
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

// Props Default Values definition
const props = withDefaults(defineProps<IItemProps>(), {
    isItemSelected: false,
    showIcon: true,
    showText: true,
    enableEvents: () => [EventItem.CLICK],
    style: (): Object | IComponentProperty => ({
        flex: defaultFlex(),
        sizing: defaultSizing(),
        link: defaultLink(),
        background: defaultBackground(),
        border: defaultBorder()
    })
})

// Variables definition
const router = useRouter()

// Reactive Properties definition
const cssStyle = ref<string>('')
const textItem = ref<ITextProps>()
const iconItem = ref<IIconMdiProps>()
const componentProperty = reactive<IComponentProperty>({ 
    flex: props.style.flex,
    sizing: props.style.sizing,
    link: props.style.link,
    background: {backgroundColor: Color.TRANSPARENT},
    border: props.style.border
})

// Computed Properties definition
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

// Watchter definition
watch(
    [() => props.style],
    () => {
        componentProperty.flex = {...defaultFlex(), ...props.style.flex }
        componentProperty.sizing = {...defaultSizing(), ...props.style.sizing}
        componentProperty.link = {...defaultLink(), ...props.style.link}
        componentProperty.background = {
            ...defaultBackground(), 
            ...props.style.background, 
            ...selecteItemProperty(props.isItemSelected, props.selectedItemProperty?.background)
        }
        componentProperty.border = {...defaultBorder(), ...props.style.border}
        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)

// Emit Events definition
const emit = defineEmits<{
    (event: EventItem, data: Object|undefined): void,
}>()


// Methods definition

/**
 * Handle mouse click event of the item component
 */
const handleClickItem = () => {
    if(!props.isItemSelected){
        if (componentProperty.background?.backgroundColor && props.clickProperty?.background?.backgroundColor){
            componentProperty.background.backgroundColor = props.clickProperty?.background?.backgroundColor
            cssStyle.value = printStyle.call(componentProperty)
        }

        if(props.clickProperty?.textProperty){
            textItem.value = {...props.textProperty, ...props.clickProperty.textProperty}
        }

        if(props.clickProperty?.iconProperty){
            iconItem.value = {...props.iconProperty, ...props.clickProperty.iconProperty}
        }  
    }

    if(props.enableEvents.includes(EventItem.CLICK)){
        emit(EventItem.CLICK, props.data)
    }

    if (props.linkUrl){
        router.push(props.linkUrl)
    }
 }


/**
 * Handle mouse hover on event of the item component
 */ 
const handleHoverOnItem = () => {
    if(!props.isItemSelected){

        if (componentProperty.background?.backgroundColor && props.hoverProperty?.background?.backgroundColor){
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

    if(props.enableEvents.includes(EventItem.HOVER_ON)){
        emit(EventItem.HOVER_ON, props.data)
    }
}

/**
 * Handle mouse hover off event of the item component
 */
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
        emit(EventItem.HOVER_OFF, undefined)
}

</script>

<script lang="ts">

/**
 * Return the default flex property for the menu
 */
const defaultFlex = (): IFlexProperty => ({
    display: FlexDisplay.FLEX,
    direction: Direction.ROW,
    align: AlignItems.CENTER,
    justify: JustifyContent.FLEX_START,
    gap: new SizeValue(10, Unit.PX),
    wrap: Wrap.NOWRAP,
})

/**
 * Return the default background style property for the item
 */
const defaultBackground = (): IBackgroundProperty => ({
    backgroundColor: Color.INHERIT
})

/**
 * Return the default border style property for the item
 */
const defaultBorder = (): IBorderProperty => ({
    borderRadius: new SizeValue(0, Unit.PX)
})

/**
 * Return the default sizing style property for the item
 */
const defaultSizing = (): ISizingProperty => ({
    width: new SizeValue(100, Unit.PRC),
    padding: new SizeValue(8, Unit.PX)
})

/**
 * Return the default link style property for the item
 */
const defaultLink = (): ILinkProperty => ({
    cursor: Cursor.DEFAULT
})

/**
 * Return the selected style property if the item has been selected
 * @param isSelected - If the item is selected or not
 * @param selectedItemBackground - The style property of the selected item
 */
 const selecteItemProperty = (isSelected: boolean, selectedItemBackground: IBackgroundProperty|undefined): IBackgroundProperty|undefined => {
    if(isSelected) {
        return {...selectedItemBackground}
    }
}

</script>
