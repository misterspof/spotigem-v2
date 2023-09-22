export const PageName = {
    HOME: 'Home',
    PLAYLIST: 'Playlist',
    ARTIST: 'Artist',
    TRACK: 'Track',
    ALBUM: 'Album'
} as const

export type PageName = typeof PageName[keyof typeof PageName]

export const PageUrl = {
    HOME: '/home',
    PLAYLIST: '/playlist',
    ARTIST: '/artist',
    TRACK: '/track',
    ALBUM: '/album',
} as const

export type PageUrl = typeof PageUrl[keyof typeof PageUrl]