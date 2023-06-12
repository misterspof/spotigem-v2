<template>
    <SvgIcon type="mdi" 
        :path="mdi" 
        :size="size" 
        :flip="flip" 
        :rotate="rotate" 
        :style="iconStyle">
    </SvgIcon>
</template>
<script setup lang="ts">

import { ref } from 'vue'
import { computed } from 'vue'
import { mdiCheckCircleOutline   } from '@mdi/js'
import SvgIcon from '@jamescoyle/vue-icon'
import type { IIconModel } from '@/model/icon/IIconModel'

const props = withDefaults(defineProps<IIconModel>(),{
    size: 24,
    flip: undefined,    
    rotate: undefined,
    color: 'black',
})

const mdi = ref(mdiCheckCircleOutline )

const iconStyle = computed(() => `color: ${props.color};`)  

</script>
<style scoped></style>