import { Router } from "express";
import {
    createBooking,
    getMyBookings,
    verifyTicket,
    getOrganizerBookings
} from "../controllers/booking.controller";
import {
    authenticate,
    authorizeRole
} from "../middleware/auth.middleware";
import { validate } from "../middleware/validate";
import { createBookingSchema, verifyTicketSchema } from "../validators/booking.validator";

const router = Router();

router.post(
    "/",
    authenticate,
    authorizeRole("attendee"),
    validate(createBookingSchema),
    createBooking
);

router.get(
    "/my",
    authenticate,
    authorizeRole("attendee"),
    getMyBookings
);
router.patch(
    "/verify",
    authenticate,
    authorizeRole("organizer"),
    validate(verifyTicketSchema),
    verifyTicket
);
router.get(
    "/organizer",
    authenticate,
    authorizeRole("organizer"),
    getOrganizerBookings
);
export default router;