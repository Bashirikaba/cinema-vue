import { api, handleApiError } from "./client";
import { EntitiesEnum, type Dictionary, type Hall, type SeatCategory } from "./types";

export async function getDictionary(entity: EntitiesEnum): Promise<Dictionary[]> {
    try {
        const { data } = await api.get<Dictionary[]>(`${entity}`);
        return data;
    } catch (error) {
        handleApiError(error, 'getDictionary');
    }
}

export async function getSeatCategories(): Promise<SeatCategory[]> {
    try {
        const { data } = await api.get<SeatCategory[]>(`${EntitiesEnum.seatCategories}`);
        return data;
    } catch (error) {
        handleApiError(error, 'getSeatCategories');
    }
}

export async function getHalls(): Promise<Hall[]> {
    try {
        const { data } = await api.get<Hall[]>(`${EntitiesEnum.halls}`);
        return data;
    } catch (error) {
        handleApiError(error, 'getHalls');
    }
}