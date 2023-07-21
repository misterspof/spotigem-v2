
// import vue lib
import axios, { AxiosError, type AxiosResponse } from 'axios'
import { defineStore } from 'pinia'

// import type
import { ErrorType } from '@/models/error/ErrorModel'
import type { ILoginState } from '@/interfaces/store/ILoginState'
import type { ITokenResponse } from '@/dto/response/ITokenResponseDTO'

// spotify sso costants
const CLIENT_ID = 'a7576555b915400da90d1d359cc9c2d9'
const CLIENT_SECRET = '5c6532bea1a842be91793e2ef344aebb'
const SCOPES = 'user-library-read playlist-read-private playlist-modify-public playlist-modify-private'
const REDIRECT_URI = 'http://localhost:8085/login/callback'
const AUTHORIZATION_CODE = 'authorization_code'
const AUTHORIZATION_URL = `https://accounts.spotify.com/authorize?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${encodeURIComponent(SCOPES)}&response_type=code`

// spotify api 
const API_URL_FETCH_TOKEN = 'https://accounts.spotify.com/api/token'
const API_URL_FETCH_USER_PROFILE = 'https://api.spotify.com/v1/me'

// http headers
const API_HEADERS_FETCH_TOKEN = { 'Content-Type': 'application/x-www-form-urlencoded' }

const buildApiUrlSearchParams = (code: string): URLSearchParams => {
    return new URLSearchParams([
        ['code', code],
        ['redirect_uri', REDIRECT_URI],
        ['grant_type', AUTHORIZATION_CODE],
        ['client_id', CLIENT_ID],
        ['client_secret', CLIENT_SECRET]
    ])
}

export const loginStore = defineStore('loginStore', {
    state: (): ILoginState => ({
        appUserProfile: null,
        isLoggedIn: false,
        token: {
            accessToken: null,
            expiresIn: null,
            refreshToken: null,
            scope: null,
            tokenType: null
        },
        isLoading: false,
        error: {
            isError: false,
            errorMsg: null,
            errorType: null,
        },
    }),
    getters: ({
        getAuthorizationUrl(): string { return AUTHORIZATION_URL },
        isAuthorized(): boolean { return !!this.token.accessToken && !!this.token.expiresIn && this.token.expiresIn > 0},
        isAuthenticated(): boolean { return this.isLoggedIn && !!this.token.accessToken && !!this.token.expiresIn && this.token.expiresIn > 0 },
        isError(): boolean { return this.error.isError },
    }),
    actions: {
        async fetchTokenByCode(code: string): Promise<void> {
            this.$reset()
            this.isLoading = true
            try {
                console.log('start fetch access token')
                const response: AxiosResponse<ITokenResponse> = await axios.post(
                    API_URL_FETCH_TOKEN,
                    buildApiUrlSearchParams(code),
                    { headers: API_HEADERS_FETCH_TOKEN }
                )
                this.setTokenState(response.data)
            } catch (error) {
                const axiosError = error as AxiosError
                console.error(axiosError)
                this.setErrorState('failed to fetch jwt access token', ErrorType.ERROR_LOGIN)
            } finally {
                this.isLoading = false
            }
        },
        async fetchUserProfile(): Promise<void> {
            this.isLoading = true
            try {
                console.log('start fetch user profile')
                const response: AxiosResponse<Object> = await
                    axios.get(API_URL_FETCH_USER_PROFILE, {
                        headers: {
                            Authorization: `Bearer ${this.token.accessToken}`,
                        },
                    })
                this.setAppUserProfile(response.data)
                this.setIsLoggedIn(true)
            } catch (error) {
                const axiosError = error as AxiosError
                console.error(axiosError)
                this.setErrorState('failed to fetch user profile info', ErrorType.ERROR_LOGIN)
                throw new Error(axiosError.message)
            } finally {
                this.isLoading = false
            }
        },
        setErrorState(errorMsg: string, errorType: ErrorType): void {
            this.error.isError = true
            this.error.errorMsg = errorMsg
            this.error.errorType = errorType
        },
        setTokenState(tokenResponse: ITokenResponse): void {
            this.token.accessToken = tokenResponse.access_token ?? null
            this.token.refreshToken = tokenResponse.refresh_token ?? null
            this.token.scope = tokenResponse.scope ?? null
            this.token.expiresIn = tokenResponse.expires_in ?? null
            this.token.tokenType = tokenResponse.token_type ?? null
        },
        setAppUserProfile(appUserPofile: Object): void {
            this.appUserProfile = appUserPofile
        },
        setIsLoggedIn(isLoggedIn: boolean){
            this.isLoggedIn = isLoggedIn
        }
    }
})