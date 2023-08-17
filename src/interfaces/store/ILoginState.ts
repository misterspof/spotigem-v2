import type { IUserProfileDTO } from "@/dto/response/IUserProfileDTO";
import type { ITokenDTO } from "@/dto/response/ITokenDTO";

export interface ILoginState {
    userProfile: IUserProfileDTO | null
    token: ITokenDTO | null,
    isLoggedIn: boolean,
}
