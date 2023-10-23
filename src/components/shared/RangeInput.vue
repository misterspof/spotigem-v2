<template>
    <div :style="cssStyle">
        <Txt :text="'Header: ' + rangeValue" :style="{text: {color: Color.WHITE}}"></Txt>
        <input type="range" :min="min" :max="max" :step="step" @input="handleRangeInput">
    </div>
</template>

<script setup lang="ts">

// Vue dependencies
import { reactive, ref, watch } from 'vue';

// Custom dependencies
import { printStyle, type IComponentProperty } from '@/interfaces/style/IComponentProperty'
import { SizeValue, Unit } from '@/models/style/SizingModel';
import { AlignItems, Direction, FlexDisplay, JustifyContent } from '@/models/style/FlexModel';

// Components dependencies
import IconMdi from '@/components/shared/IconMdi.vue';
import Txt from '@/components/shared/Txt.vue';
import { Color } from '@/models/style/ColorModel';

// Props definition
export interface IRangeInputProps {
    min?: number,
    max?: number,
    value?: number,
    step?: number
    style?: IComponentProperty
}

// Props Default Values definition
const props = withDefaults(defineProps<IRangeInputProps>(),{
    min: 0,
    max: 1,
    value: 0.5,
    step: 1 / 1000,
    style: (): IComponentProperty => defaultStyle()
})


// Reactive Properties definition
const cssStyle = ref<string>('')
const rangeValue = ref<string>('0')
const componentProperty = reactive<IComponentProperty>({
    flex: props.style.flex,
    sizing: props.style.sizing
})

// Computed Properties definition


// Watchter definition
watch(
    [() => props.style],
    () => {
        componentProperty.flex = props.style.flex
        componentProperty.sizing = props.style.sizing
        cssStyle.value = printStyle.call(componentProperty)
    },
    {immediate: true, deep: true}
)

// Methods
const handleRangeInput = (inputEvent: Event) => {
    rangeValue.value = (inputEvent.target as HTMLInputElement).value
}

</script>

<script lang="ts">

const defaultStyle = (): IComponentProperty => ({
    flex: {
        display: FlexDisplay.FLEX,
        direction: Direction.COLUMN,
        gap: new SizeValue(10, Unit.PX),
        justify: JustifyContent.FLEX_START,
        align: AlignItems.FLEX_START
    },
    sizing: {
        width: new SizeValue(50, Unit.PRC),
    }
})

</script>

<style scoped>

/*Range Reset*/
input[type="range"] {
   -webkit-appearance: none;
    appearance: none;
    background: transparent;
    cursor: pointer;
    width: 100%;
}

/* Removes default focus */
input[type="range"]:focus {
  outline: none;
  opacity: 1;
}

/***** Chrome, Safari, Opera and Edge Chromium styles *****/
/* slider track */
input[type="range"]::-webkit-slider-runnable-track {
   background-color: v-bind('Color.GRAY_4');
   border-radius: 0.5rem;
   height: 10px;
}

/* slider thumb */
input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none; /* Override default look */
   appearance: none;

   /*custom styles*/
   background-color: v-bind('Color.WHITE');
   height: 15px;
   width: 15px;
   border-radius: 50%;
   margin-top: -2.5px;
}

input[type="range"]:focus::-webkit-slider-thumb {   
  border: 1px solid v-bind('Color.WHITE');
  outline: 2px solid v-bind('Color.WHITE');
  outline-offset: 0.125rem; 
}

/******** Firefox styles ********/
/* slider track */
input[type="range"]::-moz-range-track {
   background-color: #053a5f;
   border-radius: 0.5rem;
   height: 0.5rem;
}

/* slider thumb */
input[type="range"]::-moz-range-thumb {
   border: none; /*Removes extra border that FF applies*/
   border-radius: 0; /*Removes default border-radius that FF applies*/

   /*custom styles*/
   background-color: #5cd5eb;
   height: 2rem;
   width: 1rem;
}

input[type="range"]:focus::-moz-range-thumb {
  border: 1px solid #053a5f;
  outline: 3px solid #053a5f;
  outline-offset: 0.125rem; 
}

</style>