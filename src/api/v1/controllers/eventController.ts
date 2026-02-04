import { Request, Response } from "express";
import { HTTP_STATUS } from "src/constants/httpConstants";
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
                message: 'Invalid event ID'
            });
            return;
        }

        const event = eventService.getEventById(id);
        
        if (!event) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: 'Event not found'
            });
            return;
        }

        res.status(HTTP_STATUS.OK).json(event);
    } 
    catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: 'Internal server error'
        });
    }
};