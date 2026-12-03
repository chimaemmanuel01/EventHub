import { z } from "zod";

export const createBookingSchema = z.object({
    eventId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid event ID"),
    quantity: z.number().int().min(1).max(10)
});

export const verifyTicketSchema = z.object({
    ticketCode: z.string().trim().min(1, "Ticket code is required")
});