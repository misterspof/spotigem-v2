export const PageName = {
    HOME: 'Home',
    PLAYLIST: 'Playlist',
    ARTIST: 'Artist',
    TRACK: 'Track',
} as const

export type PageName = typeof PageName[keyof typeof PageName]

export const PageUrl = {
    HOME: '/home',
    PLAYLIST: '/login',
    ARTIST: '/login',
    TRACK: '/login',
} as const

export type PageUrl = typeof PageUrl[keyof typeof PageUrl]