export type HallGridRow = (number | null)[];

export class ApiError extends Error {
    constructor(
        public status: number | undefined,
        message: string,
        public url?: string,
    ) {
        super(message);
        this.name = "ApiError";
    }
}

export interface Dictionary {
    id: string;
    name: string;
}

export type Genre = Dictionary;
export type Director = Dictionary;
export type Actor = Dictionary;
export type AgeRating = Dictionary;

export interface SeatCategory {
    id:string
    name: string;
    priceMultiplier: number;
}

export interface Movie {
    id: string;
    title: string;
    genreId: string;
    directorId: string;
    screenwriterIds: string[];
    sessions: Session[];
    actorIds: string[];
    ageRatingId: string;
    synopsis: string;
    trailerUrl: string;
    posterUrl: string;
}

export interface Hall {
    id: string;
    name: string;
    rows: number;
    seatsPerRow: number;
    grid: HallGridRow[];
}

export interface Session {
    id: string;
    movieId: string;
    hallId: string;
    datetime: string;
    basePrice: number;
}

export interface Customer {
    name: string;
    email: string;
    phone: string;
}

export interface Seat {
    row: number;
    seat: number;
    category: SeatCategory;
    price: number;
}

export interface Order {
    id: string;
    sessionId: string;
    seats: Seat[];
    total: number;
    customer: Customer;
    createdAt: string;
}

export enum EntitiesEnum {
    movies = "movies",
    genres = "genres",
    directors = "directors",
    actors = "actors",
    halls = "halls",
    sessions = "sessions",
    orders = "orders",
    ageRatings = "ageRatings",
    seatCategories = "seatCategories",
}
