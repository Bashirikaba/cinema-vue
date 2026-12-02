import { api, handleApiError } from "./client";
import type { OrderCreateInput } from "./dto";
import {
    EntitiesEnum,
    type Order,
} from "./types";

// READ

export async function getOrders(): Promise<Order[]> {
    try {
        const { data } = await api.get<Order[]>(`${EntitiesEnum.orders}`);
        return data;
    } catch (error) {
        handleApiError(error, "getOrders");
    }
}

export async function getOrderById(id: string): Promise<Order> {
    try {
        const { data } = await api.get<Order>(`${EntitiesEnum.orders}/${id}`);
        return data;
    } catch (error) {
        handleApiError(error, "getOrderById");
    }
}

export async function getOrdersBySession(sessionId: string): Promise<Order[]> {
    try {
        const { data } = await api.get<Order[]>(
            `${EntitiesEnum.sessions}/${sessionId}/${EntitiesEnum.orders}`,
        );
        return data;
    } catch (error) {
        handleApiError(error, "getOrdersBySession");
    }
}

// CREATE

export async function createOrder(input: OrderCreateInput): Promise<Order> {
    try {
        const { data } = await api.post<Order>(`${EntitiesEnum.orders}`, input);
        return data;
    } catch (error) {
        handleApiError(error, "createOrder");
    }
}

// DELETE

export async function deleteOrder(id: string): Promise<void> {
    try {
        await api.delete(`${EntitiesEnum.orders}/${id}`);
    } catch (error) {
        handleApiError(error, "deleteOrder");
    }
}