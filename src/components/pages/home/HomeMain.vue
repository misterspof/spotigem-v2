<template>
    {{ pageName }}
    {{ store.appUserProfile }}

</template>

<script setup lang="ts">
import { loginStore } from '@/stores/LoginStore';


export interface Props{
    pageName: string
}
defineProps<Props>()

const store = loginStore()

</script>

<style scoped>


</style>