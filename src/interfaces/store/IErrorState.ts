import type { ErrorType } from "@/models/error/ErrorModel"

export interface IErrorState {
    isError: boolean
    errorMsg: string | null
    errorType: ErrorType | null
}