<template>
    <Spinner v-bind="defaultSpinner()"></Spinner>
</template>

<script setup lang="ts">

// Custom dependencies
import { SizeValue, Unit } from '@/models/style/SizingModel';
import { Color } from '@/models/style/ColorModel';
import { BorderWidth } from '@/models/style/BorderModel';

// Component dependencies
import Spinner, { type ISpinnerProps } from '@/components/shared/Spinner.vue';

</script>

<script lang="ts">

/**
 * Return the default style for the spinner
 */
const defaultSpinner = (): ISpinnerProps => ({
    style: {
        border: {
            borderColor: Color.BLACK,
            borderTopColor: Color.WHITE,
            borderWidth: BorderWidth.THICK
        },
        sizing: new SizeValue(45, Unit.PX)
    }
})

</script>