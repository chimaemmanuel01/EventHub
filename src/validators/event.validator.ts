import { z } from "zod";

export const createEventSchema = z.object({
    title: z.string().trim().min(3),
    description: z.string().trim().min(10),
    date: z.string().datetime(),
    venue: z.string().trim().min(3),
    price: z.number().min(0),
    totalTickets: z.number().int().min(1)
});

export const updateEventSchema = createEventSchema.partial();