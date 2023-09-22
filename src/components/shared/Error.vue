<template>
    <Txt :text="errorMsg" :style="style"></Txt>
</template>

<script lang="ts">

const defaultText = (): ITextProperty => ({
    fontSize: new SizeValue(18, Unit.PX),
    color: Color.RED_ERROR
})

</script>

<script setup lang="ts">

import type { ITextProperty } from '@/interfaces/style/ITextProperty';
import Txt from '@/components/shared/Txt.vue';
import type { IComponentProperty } from '@/interfaces/style/IComponentProperty';
import { SizeValue, Unit } from '@/models/style/SizingModel';
import { Color } from '@/models/style/ColorModel';


export interface IError {
    errorMsg: string
    style?: {
        text?: ITextProperty 
    }
}

withDefaults(defineProps<IError>(), {
    style: (): IComponentProperty  => ({
        text: defaultText()
    })
})


</script>