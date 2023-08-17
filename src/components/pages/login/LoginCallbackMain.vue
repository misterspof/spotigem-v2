<template>
</template>

<script setup lang="ts">

import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useLoginStore } from '@/stores/LoginStore'
import axios from 'axios'

const loginStore = useLoginStore()

export interface Props {
    pageName: string
}

const router = useRouter()
const code = router.currentRoute.value.query.code as string

// When the component is mounted try to fetch the access token and refresh token
onMounted(async () => {
    await loginStore.fetchTokenByCode(code)
    router.push('/login')
});

defineProps<Props>()

</script>
<style scoped></style>