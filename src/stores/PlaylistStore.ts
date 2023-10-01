
// import vue lib
import axios, { AxiosError, type AxiosResponse } from 'axios'
import { defineStore } from 'pinia'

// import type
import { ErrorType } from '@/models/error/ErrorModel'
import type { IPlaylistState } from '@/interfaces/store/IPlaylistState'
import type { ILoadingState } from '@/interfaces/store/ILoadingState'
import type { IErrorState } from '@/interfaces/store/IErrorState'
import type { IUserPlaylistDTO } from '@/dto/response/IUserPlaylistDTO'
import { useLoginStore } from './LoginStore'

// spotify api 
const API_URL_FETCH_USER_PLAYLIST = 'https://api.spotify.com/v1/users/{id_user}/playlists'

const loginStore = useLoginStore()

export const usePlaylistStore = defineStore('usePlaylistStore', {

    state: (): IPlaylistState & ILoadingState & IErrorState => ({
        userPlaylist: null,
        loading: {
            isLoading: false
        },
        error: {
            isError: false,
            errorMsg: null,
            errorType: null
        }
    }),
    getters: ({
        isError(): boolean { return this.error.isError },
        isLoading(): boolean { return this.loading.isLoading }
    }),
    actions: {
        async fetchUserPlaylist(limit: number=20, offset: number=0): Promise<void> {
            if (!loginStore.isAuthenticated || !loginStore.userProfile?.id) {
                throw new Error('Failed fetch user playlist. User is not authenticated')
            }

            const idUser = loginStore.userProfile.id
            const apiUrl = API_URL_FETCH_USER_PLAYLIST.replace('{id_user}', idUser)
            const apiHeaders = { Authorization: `${loginStore.getAuthHeader}` }
            const apiSearchParams = { limit: limit.toString(), offset: offset.toString() }

            try {
                console.log('Start fetch user playlist')
                const response: AxiosResponse<IUserPlaylistDTO> = await axios.get(apiUrl, {
                    params: apiSearchParams,
                    headers: apiHeaders
                })
                this.setUserPlaylist(response.data)
                console.log('Complete fetch user playlist')
            } catch (error) {
                console.error(error as AxiosError)
                this.setErrorState('Failed fetch user playlist', ErrorType.ERROR_USER_PLAYLIST)
                throw new Error((error as AxiosError).message)
            } finally {
                this.loading.isLoading = false
            }
        },
        async fetchPlaylistTracks(limit: number=20, offset: number=0): Promise<void> {
            // TODO: implement for extracts playlist tracks information
        },
        setUserPlaylist(userPlaylist: IUserPlaylistDTO) {
            this.userPlaylist = userPlaylist
        },
        setErrorState(errorMsg: string, errorType: ErrorType): void {
            this.error.isError = true
            this.error.errorMsg = errorMsg
            this.error.errorType = errorType
        }
    }
})