import { Request, Response } from "express";
import mongoose from "mongoose";
import { randomBytes } from "crypto";
import Event from "../models/event.model";
import Booking from "../models/booking.model";

export const createBooking = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { eventId, quantity } = req.body;

        if (!mongoose.isValidObjectId(eventId)) {
            res.status(400).json({ message: "Invalid event ID" });
            return;
        }

        const event = await Event.findById(eventId);

        if (!event || event.status !== "approved") {
            res.status(404).json({ message: "Approved event not found" });
            return;
        }

        if (event.availableTickets < quantity) {
            res.status(400).json({
                message: "Not enough tickets available"
            });
            return;
        }

        const totalAmount = event.price * quantity;

        const ticketCode = randomBytes(6).toString("hex").toUpperCase();

        const booking = await Booking.create({
            attendee: req.user!.userId,
            event: event._id,
            quantity,
            totalAmount,
            ticketCode
        });

        event.availableTickets -= quantity;
        await event.save();

        res.status(201).json({
            message: "Ticket booking successful",
            booking
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Booking failed" });
    }
};

export const getMyBookings = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const bookings = await Booking.find({
            attendee: req.user!.userId
        }).populate("event", "title date venue");

        res.status(200).json({ bookings });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to retrieve bookings" });
    }
};

export const verifyTicket = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { ticketCode } = req.body;

        const booking = await Booking.findOne({ ticketCode });

        if (!booking) {
            res.status(404).json({ message: "Ticket not found" });
            return;
        }

        if (booking.status === "used") {
            res.status(409).json({ message: "Ticket has already been used" });
            return;
        }

        const event = await Event.findById(booking.event);

        if (!event || event.organizer.toString() !== req.user!.userId) {
            res.status(403).json({
                message: "You cannot verify tickets for this event"
            });
            return;
        }

        booking.status = "used";
        await booking.save();

        res.status(200).json({
            message: "Ticket verified successfully",
            ticketCode: booking.ticketCode
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Ticket verification failed" });
    }
};

export const getOrganizerBookings = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const events = await Event.find({
            organizer: req.user!.userId
        });

        const eventIds = events.map((event) => event._id);

        const bookings = await Booking.find({
            event: { $in: eventIds }
        })
            .populate("attendee", "name email")
            .populate("event", "title date venue");

        res.status(200).json({ bookings });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to retrieve event bookings"
        });
    }
};