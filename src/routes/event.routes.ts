import { Router } from "express";
import {
    createEvent,
    getEvents,
    getEventById,
    updateEvent,
    deleteEvent
} from "../controllers/event.controller";
import { authenticate, authorizeRole } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate";
import { createEventSchema, updateEventSchema } from "../validators/event.validator";

const router = Router();

router.get("/", getEvents);
router.get("/:id", getEventById);

router.post(
    "/",
    authenticate,
    authorizeRole("organizer"),
    validate(createEventSchema),
    createEvent
);

router.patch(
    "/:id",
    authenticate,
    authorizeRole("organizer"),
    validate(updateEventSchema),
    updateEvent
);

router.delete(
    "/:id",
    authenticate,
    authorizeRole("organizer"),
    deleteEvent
);

export default router;