export const Autocomplete = {
    OFF: 'off',
    ON: 'on',
    EMAIL: 'email',
    CURRENT_PWD: 'current-password',
    NEW_PWD: 'new-password',
    USERNAME: 'username',
} as const

export type Autocomplete = typeof Autocomplete[keyof typeof Autocomplete];