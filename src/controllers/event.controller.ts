import { Request, Response } from "express";
import mongoose from "mongoose";
import Event from "../models/event.model";

export const createEvent = async (req: Request, res: Response): Promise<void> => {
    try {
        const { title, description, date, venue, price, totalTickets } = req.body;

        const event = await Event.create({
            title,
            description,
            date,
            venue,
            price,
            totalTickets,
            availableTickets: totalTickets,
            organizer: req.user!.userId
        });

        res.status(201).json({
            message: "Event created successfully and awaiting approval",
            event
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to create event" });
    }
};

export const getEvents = async (_req: Request, res: Response): Promise<void> => {
    try {
        const events = await Event.find({ status: "approved" })
            .populate("organizer", "name");

        res.status(200).json({ events });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to retrieve events" });
    }
};

export const getEventById = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            res.status(400).json({ message: "Invalid event ID" });
            return;
        }

       const event = await Event.findById(id).populate("organizer", "name");

        if (!event || event.status !== "approved") {
    res.status(404).json({ message: "Event not found" });
    return;
}

        res.status(200).json({ event });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to retrieve event" });
    }
};

export const updateEvent = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            res.status(400).json({ message: "Invalid event ID" });
            return;
        }

       const event = await Event.findById(id);

    if (
    !event ||
    event.organizer.toString() !== req.user!.userId ||
    event.status !== "pending"
) {
    res.status(404).json({
        message: "Pending event not found or you do not own it"
    });
    return;
}

        if (!event) {
            res.status(404).json({
                message: "Pending event not found or you do not own it"
            });
            return;
        }

        Object.assign(event, req.body);

        if (req.body.totalTickets !== undefined) {
            event.availableTickets = req.body.totalTickets;
        }

        await event.save();

        res.status(200).json({
            message: "Event updated successfully",
            event
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to update event" });
    }
};

export const deleteEvent = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            res.status(400).json({ message: "Invalid event ID" });
            return;
        }

        const event = await Event.findById(id);

    if (!event || event.organizer.toString() !== req.user!.userId) {
    res.status(404).json({
        message: "Event not found or you do not own it"
    });
    return;
}

    await event.deleteOne();

        if (!event) {
            res.status(404).json({
                message: "Event not found or you do not own it"
            });
            return;
        }

        res.status(200).json({ message: "Event deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to delete event" });
    }
};