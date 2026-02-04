import { HTTP_STATUS } from "src/constants/httpConstants";

export interface Event {
    id: number;
    name: string;
    date: string;
    capacity: number;
    registrationCount: number;
}

export interface CreateEventData {
    name: string;
    date: string;
    capacity: number;
}

export interface UpdateEventData {
    name?: string;
    date?: string;
    capacity?: string;
}

export interface PopularityResponse extends Event {
    spotsRemaining: number;
    popularityScore: number;
    popularityTier: string;
}

export interface HealthStatus {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
}

let events: Event[] = [
    {
        id: 1,
        name: "Tech Conference 2025",
        date: "2025-03-15T09:00:00.000Z",
        capacity: 200,
        registrationCount: 185
    },
    {
        id: 2,
        name: "Startup Pitch Night",
        date: "2025-02-20T18:00:00.000Z",
        capacity: 50,
        registrationCount: 12
    },
    {
        id: 3,
        name: "Web Dev Workshop",
        date: "2025-02-10T10:00:00.000Z",
        capacity: 30,
        registrationCount: 30
    }
];

let nextId = 4;

const calculatePopularityScore = (registrationCount: number, capacity: number): number => {
    if (capacity === 0) return 0;
    const score = (registrationCount / capacity) * 100;
    return Math.round(score * 10) / 10;
};

const getPopularityTier = (score: number): string => {
    const popularityTier =
    score >= 90
        ? "Hot"
    : score >= 70
        ? "Popular"
    : score >= 50
        ? "Moderate"
    : score >= 25
        ? "Building"
    : "New"

    return popularityTier;
};

export const getAllEvents = (): Event[] => {
    return [...events];
};

export const getEventById = (id: number): Event | undefined => {
    return events.find(event => event.id === id);
};

export const createEvent = (eventData: CreateEventData): Event => {
    const newEvent: Event = {
        id: nextId++,
        ...eventData,
        registrationCount: 0
    };
    events.push(newEvent);
    return newEvent;
};

export const updateEvent = (id: number, updateData: UpdateEventData): Event | undefined => {
    const eventIndex = events.findIndex(event => event.id === id);
    if (eventIndex === -1) return undefined;

    events[eventIndex] = {
        ...events[eventIndex],
        ...updateData
    } as Event;

    return events[eventIndex];
}

export const deleteEvent = (id: number): boolean => {
    const initialLength = events.length;
    events = events.filter(event => event.id != id);
    return events.length < initialLength;
};

export const calculateEventPopularity = (id: number): PopularityResponse | undefined => {
    const event = getEventById(id);
    if(!event) return undefined;

    const popularityScore = calculatePopularityScore(
        event.registrationCount,
        event.capacity
    );
    const popularityTier = getPopularityTier(popularityScore);
    const spotsRemaining = event.capacity - event.registrationCount;

    return {
        ...event,
        spotsRemaining,
        popularityScore,
        popularityTier
    }
}

export const getHealthStatus = (): {
    status: string;
    uptime: number;
    timestamp: string;
    version: string
} => {
    return {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0"
    };
};