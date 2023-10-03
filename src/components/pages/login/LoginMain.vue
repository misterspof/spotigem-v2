<template>
    <ContentLayout>
        <LoginImage v-if="shouldShowImage"></LoginImage>
        <LoginButton v-if="shouldShowLoginButton" @clickButton="handleClickButton()"></LoginButton>
        <Error v-if="shouldShowError && loginStore.error?.errorMsg" :errorMsg="loginStore.error?.errorMsg"></Error>
        <LoginLoading v-if="shouldShowLoading"></LoginLoading>
    </ContentLayout>
</template>

<script setup lang="ts">

// Vue dependencies
import { useRouter } from 'vue-router';
import {computed, onMounted} from 'vue'
import { useLoginStore } from '@/stores/LoginStore';

// Component dependencies
import Error from '@/components/shared/Error.vue';
import ContentLayout from '@/components/shared/ContentLayout.vue';
import LoginButton from '@/components/pages/login/LoginButton.vue';
import LoginImage from '@/components/pages/login/LoginImage.vue';
import LoginLoading from '@/components/pages/login/LoginLoading.vue';

// Variable definition
const router = useRouter()
const loginStore = useLoginStore()

// Computed Properties definition
const shouldShowImage = computed(() => !loginStore.isLoading)
const shouldShowLoginButton = computed(() => !loginStore.isLoading)
const shouldShowError = computed (() => !loginStore.isLoading && loginStore.isError)
const shouldShowLoading = computed (() => loginStore.isLoading)

// Hooks
onMounted(() => {
    spotifyLogin()
})

// Methods

/**
 * Perform spotify login. An exception it will be raised if asny error occours
 */
const spotifyLogin = async () => {
    if(loginStore.isAuthorized && !loginStore.isError){
        try{
            loginStore.setIsLoading(true)
            await fetchUserProfileAfterDelay(2);
            router.push('/home/')
        }catch(error){
            console.log(`some error occurred ${loginStore.error.errorMsg}`)
        }
    }
}

const fetchUserProfileAfterDelay = (delay:number) => {
    return new Promise<void>((resolve) => {
        setTimeout(async () => {
            await loginStore.fetchUserProfile();
            resolve();
        }, delay * 1000);
    });
};

/**
 * Handle click button event. It will redirect to spotify login page for SSO login
 */
const handleClickButton = () => {
    window.location.href = loginStore.getAuthorizationUrl
}

</script>




