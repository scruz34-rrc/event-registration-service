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
    popularityTier: number;
}

export interface HealthStatus {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
}