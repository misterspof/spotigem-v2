<template>
    {{ pageName }}
</template>

<script setup lang="ts">

export interface Props {
    pageName: string
}

defineProps<Props>()

</script>

<style scoped>

</style>