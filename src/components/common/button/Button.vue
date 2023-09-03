<template>
    <div class="login-button" :style="cssStyle" 
        @click="emit('click')" 
        @mouseover="emit('hoverOn')"
        @mouseleave="emit('hoverOff')"
        >
        <IconMdi v-if="iconMdi" v-bind="iconMdi" ></IconMdi>
        <Txt :text="placeholder" :style="{text: style.text}"></Txt>
    </div>
</template>

<script lang="ts">

const defaultFlex = (): IFlexProperty => ({
    display: FlexDisplay.FLEX,
    direction: Direction.ROW,
    align: AlignItems.CENTER,
    justify: JustifyContent.CENTER,
    gap: new SizeValue(5, Unit.PX),
    wrap: Wrap.NOWRAP,
})

const defaultSizing = (): ISizingProperty => ({
    height: new SizeValue(48, Unit.PX),
    width: new SizeValue(324, Unit.PX),
    paddingTop: new SizeValue(8, Unit.PX),
    paddingBottom: new SizeValue(8, Unit.PX),
    paddingLeft: new SizeValue(32, Unit.PX),
    paddingRight: new SizeValue(32, Unit.PX)
})

const defaultBackground = (): IBackgroundProperty => ({
    backgroundColor: Color.BLACK_1
})

const defaultBorder = (): IBorderProperty => ({
    borderRadius: new SizeValue(500, Unit.PX)
})

const defaultText = (): ITextProperty => ({
    color: Color.WHITE
})

</script>
<script setup lang="ts">

import { reactive, ref, watch} from 'vue'
import { Color } from '@/models/style/ColorModel'
import { FlexDisplay, Direction, AlignItems, JustifyContent, Wrap } from '@/models/style/FlexModel'
import { SizeValue, Unit } from '@/models/style/SizingModel'
import type { IBackgroundProperty } from '@/interfaces/style/IBackgroundProperty'
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty'
import { type IComponentProperty, printStyle } from '@/interfaces/style/IComponentProperty'
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty'
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty'
import type { ITextProperty } from '@/interfaces/style/ITextProperty'
import IconMdi from '@/components/common/icon/mdi/IconMdi.vue'
import Txt from '@/components/common/text/Txt.vue'
import type { IIconMdi } from '@/components/common/icon/mdi/IconMdi.vue'

export interface IButtonProps {
    placeholder?: string,
    iconMdi?: IIconMdi,
    style?: {
        flex?: IFlexProperty,
        sizing?: ISizingProperty,
        background?: IBackgroundProperty,
        border?: IBorderProperty,
        text?: ITextProperty
    }
}

const props = withDefaults(defineProps<IButtonProps>(), {
    placeholder: 'Click Me',
    style: (): Object | IComponentProperty => ({
        flex: defaultFlex(),
        sizing: defaultSizing(),
        background: defaultBackground(),
        border: defaultBorder(),
        text: defaultText(),
    })
})

const emit = defineEmits(['click', 'hoverOn', 'hoverOff'])

const componentProperty = reactive<IComponentProperty>({
    flex: props.style.flex,
    background: props.style.background,
    sizing: props.style.sizing,
    border: props.style.border,
})

const cssStyle = ref<string>()

watch(
    [() => props.style],
    () => {
        componentProperty.flex = { ...defaultFlex(), ...props.style.flex }
        componentProperty.background = { ...defaultBackground(), ...props.style.background }
        componentProperty.sizing = { ...defaultSizing(), ...props.style.sizing }
        componentProperty.border = { ...defaultBorder(), ...props.style.border }
        cssStyle.value = printStyle.call(componentProperty)
    },
    { immediate: true, deep: true }
)
</script>

<style scoped>
.login-button {
    cursor: pointer
}
</style>