import { dayRange, todayIso } from "@/utils/datetime";
import { api, handleApiError } from "./client";
import {
    EntitiesEnum,
    type Session,
} from "./types";

export async function getSessions(): Promise<Session[]> {
    const condition = `datetime_gte=${todayIso()}`
    const sortExpr = `_sort=datetime&_order=asc`
    try {
        const { data } = await api.get<Session[]>(`${EntitiesEnum.sessions}?${condition}&${sortExpr}`);
        return data;
    } catch (error) {
        handleApiError(error, "getSessions");
    }
}

export async function getSessionById(id: string): Promise<Session> {
    try {
        const { data } = await api.get<Session>(`${EntitiesEnum.sessions}/${id}`);
        return data;
    } catch (error) {
        handleApiError(error, "getSessionById");
    }
}

export async function getSessionsByMovie(movieId: string): Promise<Session[]> {
    try {
        const { data } = await api.get<Session[]>(`${EntitiesEnum.movies}/${movieId}/${EntitiesEnum.sessions}`);
        return data;
    } catch (error) {
        handleApiError(error, "getSessionsByMovie");
    }
}

export async function getSessionsByHall(hallId: string): Promise<Session[]> {
    try {
        const { data } = await api.get<Session[]>(`${EntitiesEnum.halls}/${hallId}/${EntitiesEnum.sessions}`);
        return data;
    } catch (error) {
        handleApiError(error, "getSessionsByHall");
    }
}

export async function getSessionsByDate(date: string): Promise<Session[]> {
    const range = dayRange(date)
    const condition = `datetime_gte=${range.from}&datetime_lte=${range.to}`
    try {
        const { data } = await api.get<Session[]>(`${EntitiesEnum.sessions}?${condition}`);
        return data;
    } catch (error) {
        handleApiError(error, "getSessionsByHall");
    }
}