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