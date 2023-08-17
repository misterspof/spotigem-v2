<script lang="ts">

// default props
const defaultSpinnerProps = (): ISpinnerProps => ({
    style: {
        border: {
            borderColor: Color.BLACK,
            borderTopColor: Color.WHITE,
            borderWidth: BorderWidth.THICK
        },
        sizing: new SizeValue(45, Unit.PX)
    }
})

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
    iconMdi: {
        iconPath: IconPathMdi.SPOTIFY,
        color: Color.GREEN,
        size: new SizeNoUnit(26)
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
            fontSize: new SizeValue(18, Unit.PX),
            color: Color.WHITE
        }
    },
    iconMdi: {
        iconPath: IconPathMdi.SPOTIFY,
        color: Color.WHITE,
        size: new SizeNoUnit(28)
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
<script setup lang="ts">

// imports
import { onActivated, onMounted, reactive, ref } from 'vue'
import { useLoginStore } from '@/stores/LoginStore';
import MainPageContent from '@/components/common/layout/MainPageContent.vue';
import { Color } from '@/models/style/ColorModel'
import type { IMainContentPageProps } from '@/components/common/layout/MainPageContent.vue';
import { AlignItems, JustifyContent } from '@/models/style/FlexModel';
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty';
import { SizeNoUnit, SizeValue, Unit } from '@/models/style/SizingModel';
import Button, { type IButtonProps } from '@/components/common/button/Button.vue';
import logoUrl from '@/assets/logo/logo-full.png'
import Image, { type IImageProps } from '@/components/common/img/Image.vue';
import Spinner, { type ISpinnerProps } from '@/components/common/icon/custom/Spinner.vue';
import { IconPathMdi } from '@/models/style/IconModel';
import { BorderWidth } from '@/models/style/BorderModel';
import { useRouter } from 'vue-router';
import Error from '@/components/common/error/Error.vue';

// props variables
const mainPageContentProps = reactive<IMainContentPageProps>(defaultMaiPageContentProps());
const imageProps = reactive<IImageProps>(defaultImageProps())
const loginButtonProps = reactive<IButtonProps>(defaultLoginButtonProps())
const spinnerProps = reactive<ISpinnerProps>(defaultSpinnerProps())
const hoverOnButtonProps = reactive<IButtonProps>(defaultHoverOnButtonProps())

// pinia store
const loginStore = useLoginStore()

// vue router 
const router = useRouter()

onMounted(() => {
    spotifyLogin()
})

// methods
const spotifyLogin = async () => {
    if(loginStore.isAuthorized && !loginStore.isError){
        try{
            loginStore.setIsLoading(true)
            await fetchUserProfileAfterDelay(2)
            router.push('/home/')
        }catch(error){
            console.log(`some error occurred ${loginStore.error.errorMsg}`)
        }
    }
}

const fetchUserProfileAfterDelay = (delay:number) => {
    return new Promise<void>((resolve) => {
        setTimeout(async () => {
            await loginStore.fetchUserProfile();
            resolve();
        }, delay * 1000);
    });
};


const spotifySSO = () => {
    window.location.href = loginStore.getAuthorizationUrl
}
const handleHoverOn = () => {
    if (loginButtonProps.style){
        loginButtonProps.style = { ...defaultHoverOnButtonProps().style, ...hoverOnButtonProps.style }
    } 
    if (loginButtonProps.iconMdi) {
        loginButtonProps.iconMdi = {...defaultHoverOnButtonProps().iconMdi, iconPath: loginButtonProps.iconMdi.iconPath}
    }
}
const handleHoverOff = () => {
    if (loginButtonProps.style) loginButtonProps.style = {...defaultLoginButtonProps().style }
    if (loginButtonProps.iconMdi) {
        loginButtonProps.iconMdi = {iconPath: loginButtonProps.iconMdi.iconPath, ...(defaultLoginButtonProps().iconMdi)}
    }
}
</script>


<template>
    <MainPageContent :style="mainPageContentProps.style">
        <Image  v-if="!loginStore.isLoading" :src="imageProps.src" :style="imageProps.style"></Image>
        <Button  v-if="!loginStore.isLoading"
            :style="loginButtonProps.style" 
            :placeholder="'Continue With Spotify'"
            :iconMdi="loginButtonProps.iconMdi" 
            @click="spotifySSO" 
            @hoverOn="handleHoverOn" 
            @hoverOff="handleHoverOff"
        >
        </Button>
        <Error v-if="loginStore.isError && loginStore.error.errorMsg" :errorMsg="loginStore.error.errorMsg"></Error>
        <Spinner v-if="loginStore.isLoading && !loginStore.isError" :style="spinnerProps.style"></Spinner>
    </MainPageContent>
</template>

