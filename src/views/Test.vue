<template>
    <h1> Test Compoent page </h1>
    <div style="margin: 20px; justify-content: flex-start; display: flex; flex-direction: column; align-items: flex-start; gap: 20px">
        
        <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 20px">
            <h2>Icons</h2>
            <IconMdi :type="icon" :color="Color.BLACK" v-for="icon in IconType" :key="icon"></IconMdi>
            <IconCircleSpinner></IconCircleSpinner>
        </div>
        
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

import IconCircleSpinner from '@/components/common/icon/IconCircleSpinner.vue';
import type { IIconMdi } from '@/components/common/icon/IconMdi.vue';
import IconMdi from '@/components/common/icon/IconMdi.vue'
import { BorderWidth } from '@/models/style/BorderModel';
import { Color } from '@/models/style/ColorModel';
import { IconSize } from '@/models/style/IconModel';
import { IconType } from '@/models/style/IconModel';
import { type } from 'os';

const iconHome: IIconMdi = {
    type: IconType.HOME,
    size: IconSize.XXXXL
}

//import Menu from '@/components/common/menu/Menu.vue'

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

