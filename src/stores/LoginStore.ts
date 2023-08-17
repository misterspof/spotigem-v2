
// import vue lib
import axios, { AxiosError, type AxiosResponse } from 'axios'
import { defineStore } from 'pinia'

// import type
import { ErrorType } from '@/models/error/ErrorModel'
import type { ILoginState } from '@/interfaces/store/ILoginState'
import type { ITokenDTO } from '@/dto/response/ITokenDTO'
import type { IUserProfileDTO } from '@/dto/response/IUserProfileDTO'
import type { IErrorState } from '@/interfaces/store/IErrorState'
import type { ILoadingState } from '@/interfaces/store/ILoadingState'

// spotify sso costants
const CLIENT_ID = 'a7576555b915400da90d1d359cc9c2d9'
const CLIENT_SECRET = '5c6532bea1a842be91793e2ef344aebb'
const SCOPES = 'user-library-read user-read-email user-read-private playlist-read-private playlist-modify-public playlist-modify-private'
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

export const useLoginStore = defineStore('useLoginStore', {
    state: (): ILoginState & IErrorState & ILoadingState => ({
        userProfile: null,
        isLoggedIn: false,
        token: null,
        loading: {
            isLoading: false,
        },
        error: {
            isError: false,
            errorMsg: null,
            errorType: null,
        },
    }),
    getters: ({
        getAuthorizationUrl(): string { return AUTHORIZATION_URL },
        getAuthHeader(): string { return `${this.token?.token_type} ${this.token?.access_token}`},
        isAuthorized(): boolean { return !!this.token?.access_token && !!this.token?.expires_in && this.token?.expires_in > 0},
        isAuthenticated(): boolean { return this.isLoggedIn && !!this.token?.access_token && !!this.token.expires_in && this.token.expires_in > 0 },
        isError(): boolean { return this.error.isError },
        isLoading(): boolean {return this.loading.isLoading}
    }),
    actions: {
        async fetchTokenByCode(code: string): Promise<void> {
            this.$reset()
            if(!code){
                throw new Error('Failed fetch access token. No code is provided')
            }
            try {
                console.log('Start fetch access token')
                const response: AxiosResponse<ITokenDTO> = await axios.post(
                    API_URL_FETCH_TOKEN,
                    buildApiUrlSearchParams(code),
                    { headers: API_HEADERS_FETCH_TOKEN }
                )
                this.setTokenState(response.data)
                console.log('Complete fetch access token')
            } catch (error) {
                console.error(error as AxiosError)
                this.setError('Failed fetch access token', ErrorType.ERROR_LOGIN)
                throw new Error((error as AxiosError).message)
            } finally {
                this.loading.isLoading = false
            }
        },
        async fetchUserProfile(): Promise<void> {

            if(!this.isAuthorized){
                throw new Error('Failed fetch user profile. no available access token')
            }

            try {
                console.log('Start fetch user profile')
                const response: AxiosResponse<IUserProfileDTO> = await
                    axios.get(API_URL_FETCH_USER_PROFILE, {
                        headers: {
                            Authorization: `Bearer ${this.token?.access_token}`,
                        },
                    })
                this.setUserProfile(response.data)
                this.setIsLoggedIn(true)
                console.log('Complete fetch user profile')
            } catch (error) {
                console.error(error as AxiosError)
                this.setError('Failed fetch user profile info', ErrorType.ERROR_LOGIN)
                throw new Error((error as AxiosError).message)
            } finally {
                this.loading.isLoading = false
            }
        },
        setTokenState(tokenResponse: ITokenDTO): void {
            this.token = tokenResponse
        },
        setUserProfile(userProfile: IUserProfileDTO): void {
            this.userProfile = userProfile
        },
        setIsLoggedIn(isLoggedIn: boolean){
            this.isLoggedIn = isLoggedIn
        },
        setIsLoading(isLoading: boolean){
            this.loading.isLoading = isLoading
        },
        setError(errorMsg: string, errorType: ErrorType): void {
            this.error.isError = true
            this.error.errorMsg = errorMsg
            this.error.errorType = errorType
        },
    }
})