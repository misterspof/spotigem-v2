export const ErrorType = {
    ERROR_LOGIN: 'ERROR_LOGIN',
    ERROR_USER_PLAYLIST: 'ERROR_FETCH_USER_PLAYLIST',
    ERROR_FETCH_GENRES_SEED: 'ERROR_FETCH_GENRES_SEEDS'
} as const

export type ErrorType = typeof ErrorType[keyof typeof ErrorType]

export const ErrorStatusCode = {
    BAD_REQUEST: 400,
    NOT_FOUND: 404,
    FORBIDDEN: 403,
    UNOTHORIZED: 401,
    INTERNAL_SERVER_ERROR: 500,
    BAD_GATEWAY: 502,
} as const

export type ErrorStatusCode = typeof ErrorStatusCode[keyof typeof ErrorStatusCode]