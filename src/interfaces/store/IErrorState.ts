import type { ErrorType } from "@/models/error/ErrorModel"

export interface IErrorState {
    error: {
        isError: boolean
        errorMsg: string | null
        errorType: ErrorType | null
    }
}