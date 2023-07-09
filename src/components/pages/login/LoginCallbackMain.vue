<template>
</template>

<script setup lang="ts">

import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

import axios from 'axios'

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

    const params = new URLSearchParams();
    params.append('grant_type', 'authorization_code');
    params.append('code', code);
    params.append('redirect_uri', 'http://localhost:8085/login/callback');
    params.append('client_id', 'a7576555b915400da90d1d359cc9c2d9')
    params.append('client_secret', '5c6532bea1a842be91793e2ef344aebb');

    axios
        .post('https://accounts.spotify.com/api/token', params, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        })
        .then((response) => {
            const accessToken = response.data.access_token;
            const refreshToken = response.data.refresh_token;
            console.log(`Succesfull fetch access token and refresh token [accessToken:${accessToken}, refreshToken:${refreshToken}] fetched successully redirect to the login page..."`, )
            router.push(`/login?access_token=${accessToken}&refresh_token=${refreshToken}`)
            // Store the access token and refresh token securely for future use
        })
        .catch((error) => {
            // Handle the error
            console.log(error)
            router.push('/login')
        });
});


defineProps<Props>()

</script>
<style scoped></style>