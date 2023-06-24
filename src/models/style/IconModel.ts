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

export const Provider = {
    MDI : 'mdi'
}as const

export type Provider = typeof Provider[keyof typeof Provider]

export const IconType = {
    ALBUM : mdiAlbum,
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
    SPOTIFY: mdiSpotify
}as const 

export type IconType = typeof IconType[keyof typeof IconType]

export const Flip = {
    HORIZONTAL: 'horizontal',
    VERTICAL: 'vertical',
    BOTH: 'both',
} as const

export type Flip = typeof Flip[keyof typeof Flip];

export const IconSize = {
    XS: 12,
    SM: 16,
    MD: 18,
    LG: 22,
    XL: 24,
    XXL: 26,
    XXXL: 28,
    XXXXL: 32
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
    DEG_315: 315
} as const

export type Rotate = typeof Rotate[keyof typeof Rotate];