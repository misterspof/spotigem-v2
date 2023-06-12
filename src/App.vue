<template>
  <HeaderTop></HeaderTop>
  <RouterView />
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import HeaderTop from '@/components/common/header/HeaderTop.vue';
</script>
