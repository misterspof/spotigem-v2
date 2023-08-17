export interface IUserPlaylistDTO {
    href: string;
    limit: number;
    next: string | null;
    offset: number;
    previous: string | null;
    total: number;
    items: IUserPlaylistItem[];
}

export interface IUserPlaylistItem {
    collaborative: boolean;
    description: string;
    external_urls: {
        spotify: string;
    };
    href: string;
    id: string;
    images: IUserPLaylistImages[]
    name: string;
    owner: {
        external_urls: {
            spotify: string;
        };
        followers: {
            href: string | null;
            total: number;
        };
        href: string;
        id: string;
        type: string;
        uri: string;
        display_name: string;
    };
    public: boolean;
    snapshot_id: string;
    tracks: {
        href: string;
        total: number;
    };
    type: string;
    uri: string;
}

export interface IUserPLaylistImages {
    url: string;
    height: number;
    width: number;
}