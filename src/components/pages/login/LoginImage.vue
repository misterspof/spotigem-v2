<template>
    <Image v-bind="defaultImageProps()"></Image>
</template>

<script setup lang="ts">

// Custom dependencies
import type { IImageProps } from '@/components/shared/Image.vue';
import { SizeValue, Unit } from '@/models/style/SizingModel';
import logUrl from '@/assets/logo/logo-full.png';

// Component dependencies
import Image from '@/components/shared/Image.vue';

</script>

<script lang="ts">

/**
 * Return default image props
 */
const defaultImageProps = (): IImageProps => ({
    src: logUrl,
    style: {
        width: 600,
        sizing: {
            paddingRight: new SizeValue(90, Unit.PX)
        }
    }
})

</script>