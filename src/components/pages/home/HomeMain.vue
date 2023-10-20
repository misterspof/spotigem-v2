<template>
    <DefaultPageContent :pageName="PageName.HOME">
        <h1 style="color: white;"> {{ showError }}</h1>
        <TextInput
        @click-lead-icon="handleClickLeadIcon()"
        :type="inputType"
        :showLeadIcon="true"
        :showTailIcon="false"
        :showError="false"
        :show-place-holder="true"
        :leadIconProperty="{
            default: { 
                path: IconPathMdi.EYE_CLOSE, 
                color: Color.GRAY_4
            },
            click: {
                path:IconPathMdi.EYE_OPEN,
                color: Color.WHITE
            },
            hover: {
                color: Color.WHITE,
            },
            enableEvents: [EventIcon.CLICK, EventIcon.HOVER_ON, EventIcon.HOVER_OFF]
        }"
        :tailIconProperty="{
            default: { 
                path: IconPathMdi.EYE_CLOSE, 
                color: Color.GRAY_4
            },
            click: {
                path:IconPathMdi.EYE_OPEN,
                color: Color.WHITE
            },
            hover: {
                color: Color.WHITE,
            },
            enableEvents: [EventIcon.CLICK, EventIcon.HOVER_ON, EventIcon.HOVER_OFF]
        }">
        </TextInput>
    </DefaultPageContent> 
</template>

<script setup lang="ts">

// Vue dependencies
import { useLoginStore } from '@/stores/LoginStore'
import { useGenreStore} from '@/stores/GenreStore'
import { usePlaylistStore } from '@/stores/PlaylistStore'
import { onMounted, ref } from 'vue'

// Custom dependencies
import { PageName } from '@/models/page/PageModel'

// Components dependencies
import DefaultPageContent from '@/components/common/DefaultPageContent.vue'
import TextInput from '@/components/shared/TextInput.vue'
import { IconPathMdi } from '@/models/style/IconModel'
import { Color } from '@/models/style/ColorModel'
import { EventIcon } from '@/models/components/EventModel'
import { InputType } from '@/models/components/TextInputModel'

// Varidables
const loginStore = useLoginStore()
const playlistStore = usePlaylistStore()
const genreStore = useGenreStore()
const showError = ref<boolean>(false)
const counter = ref<number>(0)
const inputType = ref<InputType>(InputType.PASSWORD)

// Hooks
onMounted(() => {
    fetchUserPlaylist(),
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

const handleClickLeadIcon = () => {
    inputType.value = inputType.value == InputType.TEXT ? InputType.PASSWORD : InputType.TEXT
}

</script>