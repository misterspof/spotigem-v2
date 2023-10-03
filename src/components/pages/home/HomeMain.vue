<template>
    <DefaultPageContent :pageName="PageName.HOME">
        <h1 style="color: white;"> {{ PageName.HOME }}</h1>
        <LoginButton></LoginButton>
    </DefaultPageContent> 
</template>

<script setup lang="ts">

// Vue dependencies
import { useLoginStore } from '@/stores/LoginStore'
import { useGenreStore} from '@/stores/GenreStore'
import { usePlaylistStore } from '@/stores/PlaylistStore'
import { onMounted } from 'vue'

// Custom dependencies
import { PageName } from '@/models/page/PageModel'

// Components dependencies
import DefaultPageContent from '@/components/common/DefaultPageContent.vue'
import LoginButton from '../login/LoginButton.vue'

// Varidables
const loginStore = useLoginStore()
const playlistStore = usePlaylistStore()
const genreStore = useGenreStore()

// Hooks
onMounted(() => {
    fetchUserPlaylist()
    fetchGenres()
})

// Methods
const fetchGenres = async () => {
    if(loginStore.isAuthorized && !loginStore.isError){
        try{
            await genreStore.fetchGenres()
        }catch(error){
            console.log(`${playlistStore.error.errorMsg}`)
        }
    }
}

const fetchUserPlaylist = async () => {
    if(loginStore.isAuthorized && !loginStore.isError){
        try{
            await playlistStore.fetchUserPlaylist()
        }catch(error){
            console.log(`${playlistStore.error.errorMsg}`)
        }
    }
}

</script>