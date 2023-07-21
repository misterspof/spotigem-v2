import type { IErrorState } from "./IErrorState";

export interface IToken {
    accessToken: string | null,
    refreshToken: string | null,
    expiresIn: number | null,
    scope: string | null,
    tokenType: string | null
}

export interface ILoginState {
    appUserProfile: Object | null
    isLoggedIn: boolean,
    token: IToken,
    isLoading: boolean,
    error: IErrorState
}
