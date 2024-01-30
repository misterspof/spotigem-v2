export const ErrorType = {
    ERROR_LOGIN: 'ERROR_LOGIN',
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

export const ErrorMsg = {
    INCORRECT_USERNAME_PASSWORD: 'Incorrect username or password',
    INTERNAL_SERVER_ERROR: 'Oops! Something went wrong, please try again later',
    EMPTY_USERNAME: 'Please enter your Space Seller username or email address',
    EMPTY_PASSWORD: 'Please enter your password',
} as const

export type ErrorMsg = typeof ErrorMsg[keyof typeof ErrorMsg]