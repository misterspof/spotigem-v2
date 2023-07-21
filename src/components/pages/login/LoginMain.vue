<template>
    <MainPageContent :style="mainPageContentProps.style">
        <Image :src="imageProps.src" :style="imageProps.style"></Image>
        <Button 
            :style="loginButtonProps.style" 
            :placeholder="'Continue With Spotify'" 
            @click="spotifySSO" 
            @hoverOn="handleHoverOn" 
            @hoverOff="handleHoverOff"
        >
        </Button>
    </MainPageContent>
</template>

<script setup lang="ts">

// import vue variables
import { reactive, ref } from 'vue'
import { loginStore } from '@/stores/LoginStore';

// import vue components
import MainPageContent from '@/components/common/layout/MainPageContent.vue';

// import models
import { Color } from '@/models/style/ColorModel'
import type { IMainContentPageProps } from '@/components/common/layout/MainPageContent.vue';
import { AlignItems, JustifyContent } from '@/models/style/FlexModel';
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty';
import { SizeValue, Unit } from '@/models/style/SizingModel';

// import compoenent
import Button, { type IButtonProps } from '@/components/common/button/Button.vue';
import logoUrl from '@/assets/logo/logo-full.png'
import Image, { type IImageProps } from '@/components/common/img/Image.vue';

const store = loginStore()
const mainPageContentProps = reactive<IMainContentPageProps>(defaultMaiPageContentProps());
const imageProps = reactive<IImageProps>(defaultImageProps())
const loginButtonProps = reactive<IButtonProps>(defaultLoginButtonProps())
const hoverOnButtonProps = reactive<IButtonProps>(defaultHoverOnButtonProps())

const spotifySSO = () => {
    window.location.href = store.getAuthorizationUrl
}
const handleHoverOn = () => {
    if (loginButtonProps.style) loginButtonProps.style = { ...defaultHoverOnButtonProps().style, ...hoverOnButtonProps.style }
}
const handleHoverOff = () => {
    console.log("triggered handleHover Of") 
    if (loginButtonProps.style) loginButtonProps.style = { ...defaultLoginButtonProps().style }
}

</script>

<script lang="ts">

const defaultMaiPageContentProps = (): IMainContentPageProps => ({
    style: {
        background: {
            backgroundColor: Color.WHITE
        },
        flex: {
            justify: JustifyContent.FLEX_START,
            align: AlignItems.CENTER
        } as IFlexProperty,
        sizing: {
            height: new SizeValue(100, Unit.VH),
            paddingBottom: new SizeValue(30, Unit.VH)
        }
    }
})

const defaultLoginButtonProps = (): IButtonProps => ({
    style: {
        background: {
            backgroundColor: Color.BLACK
        }
    }
})

const defaultHoverOnButtonProps = (): IButtonProps => ({
    style: {
        background: {
            backgroundColor: Color.GREEN
        },
        text: {
            color: Color.WHITE
        }
    }
})

const defaultImageProps = (): IImageProps => ({
    src: logoUrl,
    style: {
        width: 600,
        sizing: {
            paddingRight: new SizeValue(90, Unit.PX)
        }
    }
})


</script>