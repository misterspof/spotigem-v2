<template>
    <MainPageContent :style="mainPageContentProps.style">
        <Image :src="imageProps.src" :style="imageProps.style"></Image>
        <Button
            :style="loginButtonProps.style" 
            :placeholder="'Continue With Spotify'"
            :icon="loginButtonProps.icon" 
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
import { SizeNoUnit, SizeValue, Unit } from '@/models/style/SizingModel';

// import compoenent
import Button, { type IButtonProps } from '@/components/common/button/Button.vue';
import logoUrl from '@/assets/logo/logo-full.png'
import Image, { type IImageProps } from '@/components/common/img/Image.vue';
import Spinner from '@/components/common/icon/custom/Spinner.vue';
import IconMdi from '@/components/common/icon/mdi/IconMdi.vue';
import { IconPathMdi } from '@/models/style/IconModel';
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
    if (loginButtonProps.icon) loginButtonProps.icon = { ...defaultHoverOnButtonProps().icon, ...hoverOnButtonProps.icon }

}
const handleHoverOff = () => {
    if (loginButtonProps.style) loginButtonProps.style = { ...defaultLoginButtonProps().style }
    if (loginButtonProps.icon) loginButtonProps.icon = { ...defaultLoginButtonProps().icon}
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
            paddingBottom: new SizeValue(0, Unit.PX)
        }
    }
})

const defaultLoginButtonProps = (): IButtonProps => ({
    style: {
        flex: {
            gap: new SizeValue(15, Unit.PX)
        }as IFlexProperty,
        background: {
            backgroundColor: Color.BLACK
        },
        text: {
            fontSize: new SizeValue(16, Unit.PX),
            color: Color.WHITE
        }
    },
    icon: {
        iconType: IconMdi,
        iconProps: {
            iconPath: IconPathMdi.SPOTIFY,
            color: Color.GREEN,
            size: new SizeNoUnit(26)
        }
    }
})

const defaultHoverOnButtonProps = (): IButtonProps => ({
    style: {
        flex: {
            gap: new SizeValue(15, Unit.PX)
        }as IFlexProperty,
        background: {
            backgroundColor: Color.GREEN
        },
        text: {
            color: Color.WHITE
        }
    },
    icon: {
        iconType: IconMdi,
        iconProps: {
            iconPath: IconPathMdi.SPOTIFY,
            color: Color.WHITE,
            size: new SizeNoUnit(28)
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