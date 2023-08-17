<template>
    <div>{{ pageName }}</div>
    <div>{{ loginStore.userProfile }}</div>
    <div><br></div>
    <div>{{ genreStore.genres }}</div>
    <!--<div v-for="playlist in playlistStore.userPlaylist?.items ?? []">
        <div>{{ playlist.name }}</div>
        <div>{{ playlist.description }}</div>
        <div>{{ playlist.type }}</div>
        <div> {{ playlist.id }}</div>
        <div> {{ playlist.tracks }}</div>
        <div> {{ playlist.uri }}</div>
        <div v-if="playlist.images.length > 0">
            <img :src="playlist.images[0].url" width="100"> 
        </div>  
    </div>-->
</template>

<script setup lang="ts">
import { useLoginStore } from '@/stores/LoginStore';
import { playlistStore as usePlaylistStore } from '@/stores/PlaylistStore';
import { useGenreStore} from '@/stores/GenreStore';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

// props variables
export interface Props{
    pageName: string
}
defineProps<Props>()

// vue router
const router = useRouter()

const loginStore = useLoginStore()
const playlistStore = usePlaylistStore()
const genreStore = useGenreStore()

// hook methods 
onMounted(() => {
    fetchUserPlaylist()
    fetchGenres()
})


// methods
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

<style scoped>


</style>