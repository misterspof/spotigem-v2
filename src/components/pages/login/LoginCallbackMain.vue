<template>
</template>

<script setup lang="ts">

import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { loginStore } from '@/stores/LoginStore'
import axios from 'axios'

const store = loginStore()

export interface Props {
    pageName: string
}

const router = useRouter()
const code = router.currentRoute.value.query.code as string

// When the component is mounted try to fetch the access token and refresh token
onMounted(() => {

    if (!code) {
        console.log('Error failed to fetch code')
        router.push('/login')
    }
    store.fetchTokenByCode(code)
    router.push('/login')
});


defineProps<Props>()

</script>
<style scoped></style>