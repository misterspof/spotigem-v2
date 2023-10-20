export const InputType = {
    TEXT: 'text',
    PASSWORD: 'password'
} as const; 

export type InputType = typeof InputType[keyof typeof InputType]