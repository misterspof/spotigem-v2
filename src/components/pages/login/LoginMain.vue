<template>
    <div class="login">
        <div class="login__button login__button--hover" @click="loginWithSpotify" > Login with spotify </div>
    </div>
</template>

<script setup lang="ts">

import { Color } from '@/models/style/ColorModel'
import { ref } from 'vue'

export interface Props {
    pageName: string
}

defineProps<Props>()

const loginButtonColor = ref(Color.GREEN) 
const loginButtonOnHover = ref(Color.GREEN_1)

const clientId = 'a7576555b915400da90d1d359cc9c2d9'
const redirectUri = 'http://localhost:8085/login/callback'
const scopes = 'user-library-read playlist-read-private playlist-modify-public playlist-modify-private'
const authorizationUrl = `https://accounts.spotify.com/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent(scopes)}&response_type=code`

const loginWithSpotify = () => {
    console.log(authorizationUrl)
    window.location.href = authorizationUrl
}

</script>

<style scoped>

.login {
    width: 100%;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px
}

.login__button {
    width: 300px;
    height: 50px;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    text-align: center;
    color: white;
    background-color: v-bind(loginButtonColor);
    cursor: pointer;
}

.login__button--hover:hover {
    width: 304px;
    height: 55px;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    text-align: center;
    color: white;
    background-color: v-bind(loginButtonOnHover);
}

</style>