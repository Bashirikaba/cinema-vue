import { getSeatCategories, getHalls, getDictionary } from "@/api/dictionaries";
import {
    type SeatCategory,
    type Hall,
    type Genre,
    type Actor,
    type Director,
    type AgeRating,
    EntitiesEnum,
} from "@/api/types";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useDictionariesStore = defineStore("dictionaries", () => {
    const seatCategories = ref<Map<string, SeatCategory>>(new Map());
    const halls = ref<Map<string, Hall>>(new Map());
    const genres = ref<Map<string, Genre>>(new Map());
    const actors = ref<Map<string, Actor>>(new Map());
    const directors = ref<Map<string, Director>>(new Map());
    const ageRatings = ref<Map<string, AgeRating>>(new Map());

    const toMap = <T extends { id: string }>(items: T[]): Map<string, T> =>
        new Map(items.map((item) => [item.id, item]));

    async function loadDictionaries() {
        const [
            seatCats,
            hallsData,
            genresData,
            actorsData,
            directorsData,
            ageRatingsData,
        ] = await Promise.all([
            getSeatCategories(),
            getHalls(),
            getDictionary(EntitiesEnum.genres),
            getDictionary(EntitiesEnum.actors),
            getDictionary(EntitiesEnum.directors),
            getDictionary(EntitiesEnum.ageRatings),
        ]);

        seatCategories.value = toMap(seatCats);
        halls.value = toMap(hallsData);
        genres.value = toMap(genresData);
        actors.value = toMap(actorsData);
        directors.value = toMap(directorsData);
        ageRatings.value = toMap(ageRatingsData);
    }

    const getSeatCategoryById = (id: string) => seatCategories.value.get(id);
    const getHallById = (id: string) => halls.value.get(id);
    const getGenreById = (id: string) => genres.value.get(id);
    const getActorByIds = (id: string) => actors.value.get(id);
    const getDirectorById = (id: string) => directors.value.get(id);
    const getAgeRatingById = (id: string) => ageRatings.value.get(id);

    return {
        loadDictionaries,
        getSeatCategoryById,
        getHallById,
        getGenreById,
        getActorByIds,
        getDirectorById,
        getAgeRatingById,
    };
});
