<template>
    <h1> Test Menu </h1>
    <div style="margin-top: 20px; display: flex; flex-direction: row; align-items: center; gap: 20px">
        <Menu
            :itemList="itemList" 
            :direction="Direction.VERTICAL" 
            :justify="'center'" 
            :align="'flex-start'" 
            :gap="'3px'"
            :padding="'2px'">
        </Menu>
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
import { ref, type Component, markRaw } from 'vue'
import { Direction, Color } from '@/model/enum'

import Menu from '@/components/common/menu/Menu.vue'
import type { IItem } from '@/components/common/menu/Item.vue'
import IconHome from '@/components/common/icon/materialdesign/IconHome.vue'
import IconAccount from '@/components/common/icon/materialdesign/IconAccount.vue'
import IconAlbum from '@/components/common/icon/materialdesign/IconAlbum.vue'
import IconSong from '@/components/common/icon/materialdesign/IconSong.vue'
import IconArtist from '@/components/common/icon/materialdesign/IconArtist.vue'
import IconPlaylist from '@/components/common/icon/materialdesign/IconPlaylist.vue'

const itemList = ref<Array<IItem>>([
    { name: 'Account', icon: {component: markRaw(IconAccount), props: {color: Color.BLACK, size: 22}}, size: '18px', link: '/'},
    { name: 'Home', icon: {component: markRaw(IconHome), props: {color: Color.BLACK, size: 22}}, size: '18px', link: '/home'},
    { name: 'Playlist', icon: {component: markRaw(IconPlaylist), props: {color: Color.BLACK, size: 22}}, size: '18px', link: '/playlist'},
    { name: 'Artist', icon: {component: markRaw(IconArtist), props: {color: Color.BLACK, size: 22}}, size: '18px', link: '/artist'},
    { name: 'Album', icon: {component: markRaw(IconAlbum), props: {color: Color.BLACK, size: 22}}, size: '18px', link: '/artist'},
    { name: 'Song', icon: {component: markRaw(IconSong), props: {color: Color.BLACK, size: 22}}, link: '/artist'}
])

</script>

<style scoped></style>

