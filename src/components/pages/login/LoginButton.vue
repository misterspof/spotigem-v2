<template>
    <Button v-bind="defaultButtonStyle()"></Button>
</template>

<script setup lang="ts">

// Custom dependencies
import { Color } from '@/models/style/ColorModel';
import { SizeNoUnit, SizeValue, Unit } from '@/models/style/SizingModel';
import { IconPathMdi } from '@/models/style/IconModel';
import { Cursor } from '@/models/style/CursorModel';
import { EventButton } from '@/models/components/EventModel';

// Components dependencies 
import Button, { type IButtonProps } from '@/components/shared/Button.vue';

</script>

<script lang="ts">

const defaultButtonStyle = (): IButtonProps => ({
    enableEvents: [EventButton.CLICK],
    isButtonDisabled: false,
    textProperty: {
        text: 'Continue with Spotify',
        style: {
            text: {
                color: Color.WHITE,
                fontSize: new SizeValue(17, Unit.PX),
            }
        }
    },
    iconProperty: {
        iconPath: IconPathMdi.SPOTIFY,
        color: Color.WHITE,
        size: new SizeNoUnit(22)
    },
    style: {
        sizing: {
            width: new SizeValue(98, Unit.PRC),
            maxWidth: new SizeValue(320, Unit.PX),
            height: new SizeValue(50, Unit.PX),
        },
        border: {
            borderRadius: new SizeValue(50, Unit.PX)
        },
        background: {
            backgroundColor: Color.BLACK_SOLID,
        }
    },
    hoverProperty: {
        textProperty: {
            style: {
                text: {
                    color: Color.WHITE,
                    fontSize: new SizeValue(18, Unit.PX),
                }
            }
        },
        iconProperty: {
            iconPath: IconPathMdi.SPOTIFY,
            color: Color.WHITE,
            size: new SizeNoUnit(22)
        },
        style: {
            background: {
                backgroundColor: Color.GREEN,
                opacity: new SizeNoUnit(1)

            },
            sizing: {
                width: new SizeValue(100, Unit.PRC),
                maxWidth: new SizeValue(324, Unit.PX),
                height: new SizeValue(52, Unit.PX),
            },
        }
    },
    disabledProperty: {
        textProperty: {
            style: {
                text: {
                    color: Color.BLACK_SOLID,
                    fontSize: new SizeValue(18, Unit.PX),
                },
            }
        },
        iconProperty: {
            iconPath: IconPathMdi.LOGIN,
            color: Color.BLACK_SOLID,
            size: new SizeNoUnit(22)
        },
        style: {
            background: {
                backgroundColor: Color.GREEN_3,
                opacity: new SizeNoUnit(0.3)
            },
            sizing: {
                width: new SizeValue(100, Unit.PRC),
                maxWidth: new SizeValue(324, Unit.PX),
                height: new SizeValue(52, Unit.PX),
                margin: new SizeValue(20, Unit.PX),
            },
            pointer: {
                cursor: Cursor.NOT_ALLOWED
            }
        }
    }
})


</script>