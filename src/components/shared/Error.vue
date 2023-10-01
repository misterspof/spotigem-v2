<template>
    <Txt :text="errorMsg" :style="style"></Txt>
</template>

<script setup lang="ts">

// Custom dependencies
import type { ITextProperty } from '@/interfaces/style/ITextProperty';
import type { IComponentProperty } from '@/interfaces/style/IComponentProperty';
import { SizeValue, Unit } from '@/models/style/SizingModel';
import { Color } from '@/models/style/ColorModel';

// Components dependencies
import Txt from '@/components/shared/Txt.vue';

// Props definition
export interface IErrorProps {
    errorMsg: string
    style?: {
        text?: ITextProperty 
    }
}

// Props Default Values definition
withDefaults(defineProps<IErrorProps>(), {
    style: (): IComponentProperty  => ({
        text: defaultText()
    })
})


</script>

<script lang="ts">

/**
 * Return the default text property for the error
 */
const defaultText = (): ITextProperty => ({
    fontSize: new SizeValue(18, Unit.PX),
    color: Color.RED_ERROR
})

</script>