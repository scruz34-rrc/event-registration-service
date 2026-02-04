import { Request, Response } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as eventService from "../services/eventService";

export const getAllEvents = (req: Request, res: Response): void => {
    try{
        const events = eventService.getAllEvents();
        res.status(HTTP_STATUS.OK).json({
            message: "Events retrieved",
            count: events.length,
            data: events
        });
    }
    catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: "Internal server error"
        });
    }
};

export const getEventById = (req: Request, res: Response): void => {
    try {
        const id = parseInt(req.params.id);
        
        if (isNaN(id)) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Invalid event ID"
            });
            return;
        }

        const event = eventService.getEventById(id);
        
        if (!event) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Event not found"
            });
            return;
        }

        res.status(HTTP_STATUS.OK).json(event);
    } 
    catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: "Internal server error"
        });
    }
};

export const getEventPopularity = (req: Request, res: Response): void => {
    try {
        const id = parseInt(req.params.id);
        
        if (isNaN(id)) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Invalid event ID"
            });
            return;
        }

        const popularity = eventService.calculateEventPopularity(id);
        
        if (!popularity) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Event not found"
            });
            return;
        }

        res.status(HTTP_STATUS.OK).json(popularity);
    } 
    catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: "Internal server error"
        });
    }
};

export const createEvent = (req: Request, res: Response): void => {
    try {
        const { name, date, capacity } = req.body;

        if (!name || !date || capacity === undefined) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Missing required fields: name, date, and capacity are required"
            });
            return;
        }

        if (typeof capacity !== "number" || capacity < 0) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Capacity must be a non-negative number"
            });
            return;
        }

        const newEvent = eventService.createEvent({ name, date, capacity });
        res.status(HTTP_STATUS.CREATED).json(newEvent);
    } 
    catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: "Internal server error"
        });
    }
};

export const updateEvent = (req: Request, res: Response): void => {
    try {
        const id = parseInt(req.params.id);
        
        if (isNaN(id)) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Invalid event ID"
            });
            return;
        }

        const updateData = req.body;
        
        if (updateData.capacity !== undefined && 
            (typeof updateData.capacity !== "number" || updateData.capacity < 0)) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Capacity must be a non-negative number"
            });
            return;
        }

        if (updateData.registrationCount !== undefined && 
            (typeof updateData.registrationCount !== "number" || updateData.registrationCount < 0)) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Registration count must be a non-negative number"
            });
            return;
        }

        const updatedEvent = eventService.updateEvent(id, updateData);
        
        if (!updatedEvent) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Event not found"
            });
            return;
        }

        res.status(HTTP_STATUS.OK).json(updatedEvent);
    } 
    catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: "Internal server error"
        });
    }
};

export const deleteEvent = (req: Request, res: Response): void => {
    try {
        const id = parseInt(req.params.id);
        
        if (isNaN(id)) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Invalid event ID"
            });
            return;
        }

        const deleted = eventService.deleteEvent(id);
        
        if (!deleted) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Event not found"
            });
            return;
        }

        res.status(HTTP_STATUS.OK).send();
    } 
    catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: "Internal server error"
        });
    }
};

export const getHealth = (req: Request, res: Response): void => {
    try {
        const healthData = eventService.getHealthStatus();
        res.status(HTTP_STATUS.OK).json(healthData);
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: "Internal server error"
        });
    }
};