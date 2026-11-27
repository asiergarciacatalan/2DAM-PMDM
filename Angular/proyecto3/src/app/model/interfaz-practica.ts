export interface RickAndMortyResponse<T = Character> {
    info: Info;
    results: T extends any[] ? T : T[];
}

export interface Info {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
}

export interface Character {
    id: number;
    name: string;
    status: 'Alive' | 'Dead' | 'unknown';
    species: string;
    type: string;
    gender: 'Female' | 'Male' | 'Genderless' | 'unknown';
    origin: CharacterLocation;
    location: CharacterLocation;
    image: string;
    episode: string[];
    url: string;
    created: string;
}

export interface CharacterLocation {
    name: string;
    url: string;
}

export interface CharacterConPuntos extends Character {
    puntos: number;
}


