
// import vue lib
import axios, { AxiosError, type AxiosResponse } from 'axios'
import { defineStore } from 'pinia'

// import type
import { ErrorType } from '@/models/error/ErrorModel'
import type { ILoadingState } from '@/interfaces/store/ILoadingState'
import type { IErrorState } from '@/interfaces/store/IErrorState'
import type { IGenreState } from '@/interfaces/store/IGenreState'
import type { IGenreDTO } from '@/dto/response/IGenreDTO'
import { useLoginStore } from '@/stores/LoginStore'

// spotify api 
const API_URL_FETCH_GENRES = 'https://api.spotify.com/v1/recommendations/available-genre-seeds'

const loginStore = useLoginStore()


export const useGenreStore = defineStore('useGenreStore', {

    state: (): IGenreState & ILoadingState & IErrorState => ({
        genres: [],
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
        async fetchGenres(): Promise<void> {
            const apiUrl = API_URL_FETCH_GENRES;
            const apiHeaders = { Authorization: `${loginStore.getAuthHeader}` }
            try {
                console.log('Start fetch genres seed')
                const response: AxiosResponse<IGenreDTO> = await axios.get(apiUrl, {
                    headers: apiHeaders
                });
                this.setGenres(response.data)
                console.log('Complete fetch genres seed')
            } catch (error) {
                console.error(error as AxiosError);
                this.setErrorState('Failed to fetch genre seeds', ErrorType.ERROR_USER_PLAYLIST);
                throw new Error((error as AxiosError).message);
            } finally {
                this.loading.isLoading = false;
            }
        },
        setGenres(genresDto: IGenreDTO) {
            this.genres = genresDto.genres;
        },
        setErrorState(errorMsg: string, errorType: ErrorType): void {
            this.error.isError = true;
            this.error.errorMsg = errorMsg;
            this.error.errorType = errorType;
        }
    }
})