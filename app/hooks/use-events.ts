import { ShowEvent } from "@/app/types/event";
import { useState, useEffect, useCallback, useRef } from "react";

interface CreateEventPayload {
    title: string;
    date: string;
    location: string;
    description: string;
}

const API_URL = `${import.meta.env.VITE_API_URL}/events`;
const CACHE_TTL_MS = 60 * 1000;

const sortByNearestDate = (eventA: ShowEvent, eventB: ShowEvent): number => {
    const dateA = new Date(eventA.date);
    const dateB = new Date(eventB.date);
    return dateA.getTime() - dateB.getTime();
};

interface EventCache {
    data: ShowEvent[];
    timestamp: number;
}

export function useEvents() {
    const [events, setEvents] = useState<ShowEvent[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const cacheRef = useRef<EventCache | null>(null);
    const isFetchingRef = useRef(false);

    const fetchEvents = useCallback(async (forceRefresh = false) => {
        if (isFetchingRef.current && !forceRefresh) return;

        setError(null);
        const currentTime = Date.now();

        const cache = cacheRef.current;
        const isCacheValid = cache && (currentTime - cache.timestamp) < CACHE_TTL_MS;

        if (isCacheValid && !forceRefresh) {
            setEvents(cache.data.slice().sort(sortByNearestDate));
            setIsLoading(false);
            return;
        }

        if (cache && !forceRefresh) {
            setEvents(cache.data.slice().sort(sortByNearestDate));
        }

        isFetchingRef.current = true;
        setIsLoading(true);

        try {
            const response = await fetch(API_URL, {
                method: 'GET',
                credentials: 'include',
            });

            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error("Autenticação necessária.");
                }
                throw new Error(`Erro de rede: ${response.statusText}`);
            }

            const data: ShowEvent[] = await response.json();

            cacheRef.current = {
                data: data,
                timestamp: Date.now()
            };

            setEvents(data.slice().sort(sortByNearestDate));
            setError(null);

        } catch (err) {
            const errorMessage = err instanceof Error
                ? err.message
                : "Um erro desconhecido ocorreu ao buscar eventos.";
            setError(errorMessage);

            if (!cache) {
                setEvents([]);
            }
        } finally {
            setIsLoading(false);
            isFetchingRef.current = false;
        }
    }, []);

    useEffect(() => {
        fetchEvents(true);
    }, [fetchEvents]);

    const createEvent = useCallback(async (eventPayload: CreateEventPayload) => {
        let success = false;
        let errorMessage: string | undefined;

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(eventPayload),
            });

            const responseData = await response.json();

            if (!response.ok) {
                errorMessage = responseData.detail
                    || responseData.message
                    || "Erro desconhecido ao adicionar evento.";
                throw new Error(errorMessage);
            }

            success = true;

            cacheRef.current = null;
            await fetchEvents(true);

        } catch (error) {
            errorMessage = errorMessage || (error instanceof Error
                ? error.message
                : "Falha na comunicação com a API.");
            console.error("Erro ao criar evento:", error);
            success = false;
        }

        return { success, errorMessage };
    }, [fetchEvents]);

    const deleteEvent = useCallback(async (eventId: string) => {
        let success = false;
        let errorMessage: string | undefined;

        try {
            const response = await fetch(`${API_URL}/${eventId}`, {
                method: 'DELETE',
                credentials: 'include',
            });

            if (!response.ok) {
                const responseData = await response.json().catch(() => ({}));
                errorMessage = responseData.detail
                    || responseData.message
                    || "Erro desconhecido ao deletar evento.";
                throw new Error(errorMessage);
            }

            success = true;

            cacheRef.current = null;
            await fetchEvents(true);

        } catch (error) {
            errorMessage = errorMessage || (error instanceof Error
                ? error.message
                : "Falha na comunicação com a API.");
            console.error("Erro ao deletar evento:", error);
            success = false;
        }

        return { success, errorMessage };
    }, [fetchEvents]);

    const refetchEvents = useCallback(() => {
        cacheRef.current = null;
        return fetchEvents(true);
    }, [fetchEvents]);

    return {
        events,
        isLoading,
        error,
        createEvent,
        deleteEvent,
        refetchEvents,
    };
}