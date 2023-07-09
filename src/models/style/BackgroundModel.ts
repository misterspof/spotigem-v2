export const BackgroundRepeat = {
    REPEAT: 'repeat',
    REPEAT_X: 'repeat-x',
    REPEAT_Y: 'repeat-y',
    NO_REPEAT: 'no-repeat',
} as const

export type BackgroundRepeat = typeof BackgroundRepeat[keyof typeof BackgroundRepeat]

export const BackgroundAttachment = {
    SCROLL: 'scroll',
    FIXED: 'fixed',
} as const

export type BackgroundAttachment = typeof BackgroundAttachment[keyof typeof BackgroundAttachment]

export const BackgroundClip = {
    BORDER_BOX: 'border-box',
    PADDING_BOX: 'padding-box',
    CONTENT_BOX: 'content-box',
} as const

export type BackgroundClip = typeof BackgroundClip[keyof typeof BackgroundClip]

export const BackgroundOrigin = {
    BORDER_BOX: 'border-box',
    PADDING_BOX: 'padding-box',
    CONTENT_BOX: 'content-box',
} as const

export type BackgroundOrigin = typeof BackgroundOrigin[keyof typeof BackgroundOrigin]


export const BackgroundSize = {
    AUTO: 'auto',
    COVER: 'cover',
    CONTAIN: 'contain',
} as const;

export type BackgroundSize = typeof BackgroundSize[keyof typeof BackgroundSize]


export const BackgroundPosition = {
    LEFT_TOP: 'left top',
    CENTER: 'center',
    RIGHT_BOTTOM: 'right bottom',
} as const;

export type BackgroundPosition = typeof BackgroundPosition[keyof typeof BackgroundPosition]
