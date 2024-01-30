<template>
    <DefaultPageContent :pageName="PageName.PLAYLIST">
        <h1 style="color: white;">{{ PageName.PLAYLIST }}</h1>
    </DefaultPageContent> 
</template>

<script setup lang="ts">

// Custom Dependencies
import { PageName } from '@/models/page/PageModel'

// Components
import DefaultPageContent from '@/components/common/DefaultPageContent.vue'

</script>