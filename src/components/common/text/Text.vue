<template>
    <div> {{ value }} </div>
</template>
<script setup lang="ts">

import {type ITextModel} from '@/models/ITextModel'
import { Color } from '@/models/Enum';

const props = withDefaults(defineProps<ITextModel>(),{
        size: 18,
        color: Color.BLACK
    }
)

</script>
<style scoped></style>