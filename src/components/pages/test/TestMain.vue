<template>
    <DefaultPageContent :pageName="PageName.TEST">
        <h1 style="color: white;">{{ PageName.TEST }}</h1>
        <TextInput></TextInput>
        <TextInput :showError="true"></TextInput>
        <TextInput :leadIconProperty="{
            default:{
                path: IconPathMdi.SEARCH,
                color: Color.WHITE
            }
        }"
        :inputProperty="{
            sizing: {
                width: new SizeValue(100, Unit.PRC)
            },
            border: {
                borderRadius: new SizeValue(25, Unit.PX)
            }
        }"
        ></TextInput>

        <RangeInput></RangeInput>
        <RangeInput></RangeInput>
        <RangeInput></RangeInput>
        <RangeInput></RangeInput>

    </DefaultPageContent> 
</template>

<script setup lang="ts">

// Custom Dependencies
import { PageName } from '@/models/page/PageModel'
import { SizeValue } from '@/models/style/SizingModel';
import { IconPathMdi } from '@/models/style/IconModel';
import { Color } from '@/models/style/ColorModel';
import { Unit } from '@/models/style/SizingModel';

// Components
import DefaultPageContent from '@/components/common/DefaultPageContent.vue'
import RangeInput from '@/components/shared/RangeInput.vue'
import TextInput from '@/components/shared/TextInput.vue';

</script>