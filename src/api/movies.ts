import { api, handleApiError } from "./client";
import { EntitiesEnum, type Movie, type MovieFiltersValue } from "./types";

export async function getMovies(): Promise<Movie[]> {
    try {
        const { data } = await api.get<Movie[]>(
            `${EntitiesEnum.movies}?_embed=${EntitiesEnum.sessions}`,
        );
        return data;
    } catch (error) {
        handleApiError(error, "getMovies");
    }
}

export async function getMovieById(id: string[]): Promise<Movie> {
    try {
        const { data } = await api.get<Movie>(`${EntitiesEnum.movies}/${id}`);
        return data;
    } catch (error) {
        handleApiError(error, "getMovieById");
    }
}

export async function getMoviesByIds(ids: string[]): Promise<Movie[]> {
    const condition = ids.map((id) => `id=${id}`).join("&");
    try {
        const { data } = await api.get<Movie[]>(
            `${EntitiesEnum.movies}?${condition}`,
        );
        return data;
    } catch (error) {
        handleApiError(error, "getMovieByIds");
    }
}

export async function getMoviesByFilters(filters: MovieFiltersValue, ids?: string[]) {
    let partials: string[] = [];
    if (filters.ageRatingId) partials.push(`ageRatingId=${filters.ageRatingId}`);
    if (filters.genreId) partials.push(`genreId=${filters.genreId}`);
    if (filters.title) partials.push(`title_like=${filters.title}`);
    if (filters.date && ids) partials.push(ids.map((id) => `id=${id}`).join("&"));
    const fullCondition = '&' + partials.join("&");
    try {
        const { data } = await api.get<Movie[]>(`${EntitiesEnum.movies}?${fullCondition}`);
        return data;
    } catch (error) {
        handleApiError(error, "getMovieByFilters");
    }
}
