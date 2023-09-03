<template>
<Menu :items="defaultMenuProps().items" :style="defaultMenuProps().style"></Menu>
</template>

<script lang="ts">

const defaultMenuProps = (): IMenuProps => ({
    items: [
        {textProperty: {text: 'Artist'}, iconProperty: {iconPath: IconPathMdi.ARTIST}},
        {textProperty: {text: 'Album'}, iconProperty: {iconPath: IconPathMdi.ALBUM} },
        {textProperty: {text: 'Playlist'}, iconProperty: {iconPath: IconPathMdi.PLAYLIST} },
    ],
    style: {
        flex: {
            direction: Direction.ROW
        } as IFlexProperty
    }
})

</script>


<script setup lang="ts">

import { useLoginStore } from '@/stores/LoginStore'
import { playlistStore as usePlaylistStore } from '@/stores/PlaylistStore'
import { useGenreStore} from '@/stores/GenreStore'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import type { IMenuProps } from '@/components/common/menu/Menu.vue'
import { IconPathMdi } from '@/models/style/IconModel'
import Menu from '@/components/common/menu/Menu.vue'
import { Color } from '@/models/style/ColorModel'
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty'
import { Direction } from '@/models/style/FlexModel'

export interface Props{
    pageName: string
}

defineProps<Props>()

const router = useRouter()
const loginStore = useLoginStore()
const playlistStore = usePlaylistStore()
const genreStore = useGenreStore()

onMounted(() => {
    fetchUserPlaylist()
    fetchGenres()
})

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