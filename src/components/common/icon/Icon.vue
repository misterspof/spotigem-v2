<template>
    <component :is="" v-bind=""></component>
</template>
<scripts setup lang="ts">

export interface IIcon {
    iconName: string,
    iconsStyle: Object
}

const props = defineProps<IIcon>()


</scripts>