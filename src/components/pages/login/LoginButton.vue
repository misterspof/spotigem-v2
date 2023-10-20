<template>
    <Button 
        v-bind="defaultButtonStyle()"
        @click-button="handleClickButton()">
    </Button>
</template>

<script setup lang="ts">

// Custom dependencies
import type { ITextProps } from '@/components/shared/Txt.vue';
import { EventButton } from '@/models/components/EventModel';
import { Color } from '@/models/style/ColorModel';
import { SizeNoUnit, SizeValue, Unit } from '@/models/style/SizingModel';

// Components dependencies 
import Button, { type IButtonProps } from '@/components/shared/Button.vue';
import type { IIconMdiProps } from '@/components/shared/IconMdi.vue';
import { IconPathMdi } from '@/models/style/IconModel';
import { AlignItems, JustifyContent } from '@/models/style/FlexModel';
import { TextAlign } from '@/models/style/TextModel';

// Emit Event definition
const emit = defineEmits<{
    (event: EventButton): void
}>()

// Methods

/**
 * Handle click button event
 */
const handleClickButton = () => {
    emit(EventButton.CLICK)
}

</script>

<script lang="ts">

const defaultButtonStyle = (): IButtonProps => ({
    textProperty: defaultText(),
    iconProperty: defaultIcon(),    
    hoverProperty: {
        textProperty: defaultHoverText(),
        iconProperty: defaultHoverIcon(),
        background: { 
            backgroundColor: Color.GREEN
        }
    },
    style: {
        sizing: {
            width: new SizeValue(346, Unit.PX)
        },
        border: {
            borderRadius: new SizeValue(500, Unit.PX)
        },
        flex: {
            gap: new SizeValue(15, Unit.PX),
        },
        background: {
            backgroundColor: Color.BLACK
        }
    }
})

const defaultText = (): ITextProps => ({
    text: "Continue With Spotify",
    style: {
        text: {
            color: Color.WHITE,
            fontSize: new SizeValue(16, Unit.PX),
        }
    }
})

const defaultHoverText = (): ITextProps => ({
    text: defaultText().text,
    style: {
        text: {
            color: defaultText().style?.text?.color,
            fontSize: new SizeValue(18, Unit.PX),
        }
    }
})

const defaultIcon = (): IIconMdiProps => ({
    iconPath: IconPathMdi.SPOTIFY,
    color: Color.WHITE,
    size: new SizeNoUnit(26)
})

const defaultHoverIcon = (): IIconMdiProps => ({
    ...defaultIcon(), ...{size: new SizeNoUnit(30)} 
})

</script>