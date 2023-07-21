import {
    mdiAccountMusic,
    mdiAlbum,
    mdiAlertCircleOutline,
    mdiCheckCircleOutline,
    mdiClose,
    mdiCogOutline,
    mdiHome,
    mdiInformationOutline,
    mdiLoginVariant,
    mdiLogoutVariant,
    mdiMenu,
    mdiMusic,
    mdiPlaylistMusic,
    mdiSpotify
} from "@mdi/js";
import { SizeValue } from "@/models/style/SizingModel";

export const Provider = {
    MDI: 'mdi',
    CUSTOM: 'IconTypeCustom'
} as const

export type Provider = typeof Provider[keyof typeof Provider]

export const IconTypeCustom = {
    SPINNER: 'IconCircleSpinner'
} as const

export type IconTypeCustom = typeof IconTypeCustom[keyof typeof IconTypeCustom]

export const IconTypeMdi = {
    ALBUM: mdiAlbum,
    ALERT: mdiAlertCircleOutline,
    ARTIST: mdiAccountMusic,
    CHECK: mdiCheckCircleOutline,
    CLOSE: mdiClose,
    HOME: mdiHome,
    INFO: mdiInformationOutline,
    LOGIN: mdiLoginVariant,
    LOGOUT: mdiLogoutVariant,
    MENU: mdiMenu,
    PLAYLIST: mdiPlaylistMusic,
    SETTINGS: mdiCogOutline,
    SONT: mdiMusic,
    SPOTIFY: mdiSpotify,
    SPINNER: 'IconCircleSpinner'
} as const

export type IconTypeMdi = typeof IconTypeMdi[keyof typeof IconTypeMdi]

export const Flip = {
    HORIZONTAL: 'horizontal',
    VERTICAL: 'vertical',
    BOTH: 'both',
} as const

export type Flip = typeof Flip[keyof typeof Flip];

const BASE_ICON_SIZE = 8

export const IconSize = {
    NONE: new SizeValue(BASE_ICON_SIZE * 0),
    XS: new SizeValue(BASE_ICON_SIZE * 1),
    SM: new SizeValue(BASE_ICON_SIZE * 2),
    MD: new SizeValue(BASE_ICON_SIZE * 3),
    LG: new SizeValue(BASE_ICON_SIZE * 4),
    XL: new SizeValue(BASE_ICON_SIZE * 5),
} as const;

export type IconSize = typeof IconSize[keyof typeof IconSize];

export const Rotate = {
    NONE: 0,
    DEG_45: 45,
    DEG_90: 90,
    DEG_135: 135,
    DEG_180: 180,
    DEG_225: 225,
    DEG_270: 270,
    DEG_315: 315,
    DEG_360: 315
} as const

export type Rotate = typeof Rotate[keyof typeof Rotate];