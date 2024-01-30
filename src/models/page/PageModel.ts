export const PageName = {
    LOGIN: 'Login',
    HOME: 'Home',
    PLAYLIST: 'Playlist',
    ALBUM: 'Album',
    ARTIST: 'Artist',
    TRACK: 'Track',
    TEST: 'Test Page',
} as const

export type PageName = typeof PageName[keyof typeof PageName]

export const PageUrl = {
    LOGIN: '/login',
    HOME: '/home',
    PLAYLIST: '/playlist',
    ALBUM: '/album',
    ARTIST: '/artist',
    TRACK: '/track',
    TEST: '/test',
} as const

export type PageUrl = typeof PageUrl[keyof typeof PageUrl]