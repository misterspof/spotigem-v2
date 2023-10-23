<template>
        <TextInput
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
import TextInput from '@/components/shared/TextInput.vue'
import { IconPathMdi } from '@/models/style/IconModel'
import { Color } from '@/models/style/ColorModel'
import { EventIcon } from '@/models/components/EventModel'
import { InputType } from '@/models/components/TextInputModel'

// Varidables
const inputType = ref<InputType>(InputType.PASSWORD)


</script>