import { api, handleApiError } from "./client";
import {
    EntitiesEnum,
    type Movie,
} from "./types";

export async function getMovies(): Promise<Movie[]> {
    try {
        const { data } = await api.get<Movie[]>(`${EntitiesEnum.movies}?_embed=${EntitiesEnum.sessions}`);
        return data;
    } catch (error) {
        handleApiError(error, "getMovies");
    }
}

export async function getMovieById(id: string): Promise<Movie> {
    try {
        const { data } = await api.get<Movie>(`${EntitiesEnum.movies}/${id}`);
        return data;
    } catch (error) {
        handleApiError(error, "getMovieById");
    }
}

export async function getMoviesByGenre(genreId: string): Promise<Movie[]> {
    try {
        const { data } = await api.get<Movie[]>(`${EntitiesEnum.genres}/${genreId}/${EntitiesEnum.movies}`);
        return data;
    } catch (error) {
        handleApiError(error, "getMoviesByGenre");
    }
}

export async function getMoviesByDirector(directorId: string): Promise<Movie[]> {
    try {
        const { data } = await api.get<Movie[]>(`${EntitiesEnum.directors}/${directorId}/${EntitiesEnum.movies}`);
        return data;
    } catch (error) {
        handleApiError(error, "getMoviesByDirector");
    }
}

export async function getMoviesByActor(actorId: string): Promise<Movie[]> {
    try {
        const { data } = await api.get<Movie[]>(`${EntitiesEnum.actors}/${actorId}/${EntitiesEnum.movies}`);
        return data;
    } catch (error) {
        handleApiError(error, "getMoviesByActor");
    }
}

export async function getMoviesByAgeRating(ageRatingId: string): Promise<Movie[]> {
    try {
        const { data } = await api.get<Movie[]>(`${EntitiesEnum.ageRatings}/${ageRatingId}/${EntitiesEnum.movies}`);
        return data;
    } catch (error) {
        handleApiError(error, "getMoviesByAgeRating");
    }
}