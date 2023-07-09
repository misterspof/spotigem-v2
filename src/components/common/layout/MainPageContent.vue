<template>
    <div class="main-content-container">
        <slot></slot>
    </div>
</template>

<script setup lang="ts">
import type { IBackgroundProperty } from '@/interfaces/style/IBackgroundProperty';
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty';
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty';
import { AlignItems, Direction, FlexDisplay, JustifyContent } from '@/models/style/FlexModel';
import { Padding, SizeValue, Unit } from '@/models/style/SizingModel';


export interface IMainPageContent {
    style: {
        flex?: IFlexProperty,
        sizing?: ISizingProperty,
        background?: IBackgroundProperty
    }
}

const props = withDefaults(defineProps<IMainPageContent>(),{
    style: (): Object => ({
        flex: () => ({
            display: FlexDisplay,
            direction: Direction.COLUMN,
            alignItems: AlignItems.CENTER,
            justifyContent: JustifyContent.FLEX_START,
            gap: new SizeValue(15, Unit.PX)
        }),
        sizing: () => {
            padding: new SizeValue(50, Unit.PX) 
        }
    })
})

</script>