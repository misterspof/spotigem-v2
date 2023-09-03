<template>
    <PageContent v-bind="defaultPageLayout()">
        <Sidebar></Sidebar>
        <PageContent v-bind="defaultMainPageContentProps()">
                <Menu v-bind="defaultMenuProps()"></Menu>
                <Menu v-bind="defaultMenuProps()"></Menu>
           
                <Menu v-bind="defaultMenuProps()"></Menu>
                <Menu v-bind="defaultMenuProps()"></Menu>
                <Menu v-bind="defaultMenuProps()"></Menu>
                <Menu v-bind="defaultMenuProps()"></Menu>

                <Menu v-bind="defaultMenuProps()"></Menu>

                <Menu v-bind="defaultMenuProps()"></Menu>

                <Menu v-bind="defaultMenuProps()"></Menu>

                <Menu v-bind="defaultMenuProps()"></Menu>

                <Menu v-bind="defaultMenuProps()"></Menu>

                <Menu v-bind="defaultMenuProps()"></Menu>

                <Menu v-bind="defaultMenuProps()"></Menu>


        </PageContent>
    </PageContent> 
</template>

<script lang="ts">

const defaultPageLayout = (): IMainContentPageProps => ({
    style: {
        background: {
            backgroundColor: Color.BLACK_SOLID
        },
        flex: {
            display: Display.FLEX,
            direction: Direction.ROW,
            justify: JustifyContent.FLEX_START,
            align: AlignItems.FLEX_START,
            gap: new SizeValue(1, Unit.PRC)
        } as IFlexProperty,
        sizing: {
            height: new SizeValue(100, Unit.VH),
            width: new SizeValue(100, Unit.PRC),
            paddingLeft: new SizeValue(1, Unit.PRC),
            paddingTop: new SizeValue(1, Unit.PRC),
            paddingBottom: new SizeValue(1, Unit.PRC),
            paddingRight: new SizeValue(1, Unit.PRC),
            margin: new SizeValue(0, Unit.PX),
        }
    }
})

const defaultMainPageContentProps = (): IMainContentPageProps => ({
    style: {
        background: {
            backgroundColor: Color.BLACK
        },
        flex: {
            justify: JustifyContent.FLEX_START,
            align: AlignItems.CENTER
        } as IFlexProperty,
        sizing: {
            height: new SizeValue(100, Unit.PRC),
            width: new SizeValue(100, Unit.PRC),
            padding: new SizeValue(10, Unit.PX),
            margin: new SizeValue(0, Unit.PX),
        },
        scroll: {
            overflowY: 'scroll'
        },
        border: {
            borderRadius: new SizeValue(10, Unit.PX)
        }
    }
})
const defaultMenuProps = (): IMenuProps => ({
    items: [
        {textProperty: {text: 'Artist', style: {text: {color: Color.WHITE_1}}}, iconProperty: {iconPath: IconPathMdi.ARTIST, color: Color.WHITE}},
        {textProperty: {text: 'Album', style: {text: {color: Color.WHITE_1}}}, iconProperty: {iconPath: IconPathMdi.ALBUM, color: Color.WHITE}},
        {textProperty: {text: 'Playlist', style: {text: {color: Color.WHITE_1}}}, iconProperty: {iconPath: IconPathMdi.PLAYLIST, color: Color.WHITE}},
    ],
    style: {
        flex: {
            direction: Direction.COLUMN,
            justify: JustifyContent.FLEX_START,
            align: AlignItems.CENTER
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
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty'
import { AlignItems, Direction, Gap, JustifyContent } from '@/models/style/FlexModel'
import Sidebar from '@/components/common/navbar/Sidebar.vue'
import MainPageContent, { type IMainContentPageProps } from '@/components/common/layout/PageContent.vue'
import { Unit, SizeValue, Margin } from '@/models/style/SizingModel'
import { Color } from '@/models/style/ColorModel'
import PageContent from '@/components/common/layout/PageContent.vue'
import { Display } from '@/models/style/LayoutModel'
import { CONNREFUSED } from 'dns'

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