
import type MenuVue from '@/components/common/menu/Menu.vue';
<script lang="ts">

const defaultBackground = () => {

}

</script>
<template>
    <h1>I'm in the test main page</h1>
    <Menu :items="[
        {
            textProperty: {
                text: 'Pippo',
            },
            style: {
                background: {
                    backgroundColor: Color.GRAY
                }
            }
        }
    ]"></Menu></template>

<script setup lang="ts">
import Menu from '@/components/common/menu/Menu.vue';
import type { IBackgroundProperty } from '@/interfaces/style/IBackgroundProperty';
import type { IComponentProperty } from '@/interfaces/style/IComponentProperty';
import { Color } from '@/models/style/ColorModel';

</script>