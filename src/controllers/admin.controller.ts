import { Request, Response } from "express";
import mongoose from "mongoose";
import Event from "../models/event.model";
import User from "../models/user.model";

export const getPendingEvents = async (
    _req: Request,
    res: Response
): Promise<void> => {
    try {
        const events = await Event.find({ status: "pending" })
            .populate("organizer", "name email");

        res.status(200).json({ events });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to retrieve pending events" });
    }
};

export const approveEvent = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            res.status(400).json({ message: "Invalid event ID" });
            return;
        }

        const event = await Event.findById(id);

if (!event || event.status !== "pending") {
    res.status(404).json({ message: "Pending event not found" });
    return;
}

event.status = "approved";
await event.save();

        res.status(200).json({
            message: "Event approved successfully",
            event
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to approve event" });
    }
};

export const rejectEvent = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            res.status(400).json({ message: "Invalid event ID" });
            return;
        }

        const event = await Event.findById(id);

if (!event || event.status !== "pending") {
    res.status(404).json({ message: "Pending event not found" });
    return;
}

event.status = "rejected";
await event.save();

        res.status(200).json({
            message: "Event rejected successfully",
            event
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to reject event" });
    }
};
export const updateUserRole = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { id } = req.params;
        const { role } = req.body;

        if (!["organizer", "attendee"].includes(role)) {
            res.status(400).json({
                message: "Role must be organizer or attendee"
            });
            return;
        }

        if (!mongoose.isValidObjectId(id)) {
            res.status(400).json({ message: "Invalid user ID" });
            return;
        }

        const user = await User.findById(id);

        if (!user) {
            res.status(404).json({ message: "User not found" });
            return;
        }

        user.role = role;
        user.isApproved = role === "organizer";
        await user.save();

        res.status(200).json({
            message: "User role updated successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isApproved: user.isApproved
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to update user role" });
    }
};