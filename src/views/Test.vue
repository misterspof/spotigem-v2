<template>
    <h1> Test Menu </h1>
    <div style="margin-top: 20px; display: flex; flex-direction: row; align-items: center; gap: 20px">
        <!--<Menu :itemList="itemList"></Menu>-->
        <!--<IconHome></IconHome>
        <IconSpinner></IconSpinner>
        <IconAccount></IconAccount>
        <IconPlaylist></IconPlaylist>
        <IconAlbum></IconAlbum>
        <IconSong></IconSong>
        <IconArtist></IconArtist>
        <IconSpotify></IconSpotify>-->
    </div>
</template>

<script setup lang="ts">

//import Menu from '@/components/common/menu/Menu.vue'
import type { IItem } from '@/components/common/menu/Item.vue'
import { IconMDI } from '@/'

// const itemList = ref<Array<IItem>>([
//     { name: 'Home', icon: {component: markRaw(IconHome), props: {color: Color.BLACK, size: 22}}, size: '18px', link: '/home', color: Color.BLACK},
//     { name: 'Account', icon: {component: markRaw(IconAccount), props: {color: Color.BLACK, size: 22}}, size: '18px', link: '/', color: Color.BLACK},
//     { name: 'Playlist', icon: {component: markRaw(IconPlaylist), props: {color: Color.BLACK, size: 22}}, size: '18px', link: '/playlist', color: Color.BLACK},
//     { name: 'Artist', icon: {component: markRaw(IconArtist), props: {color: Color.BLACK, size: 22}}, size: '18px', link: '/artist', color: Color.BLACK},
//     { name: 'Album', icon: {component: markRaw(IconAlbum), props: {color: Color.BLACK, size: 22}}, size: '18px', link: '/artist', color: Color.BLACK},
//     { name: 'Song', icon: {component: markRaw(IconSong), props: {color: Color.BLACK, size: 22}}, link: '/artist', color: Color.BLACK}
// ])

</script>

<style scoped></style>

