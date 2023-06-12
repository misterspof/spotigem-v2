import { Direction } from "@/model/enum"

export interface IIconModel {
    size?: number,
    flip?: Direction | undefined,    
    rotate?: number | undefined,
    color?: string,
}

