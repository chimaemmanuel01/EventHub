import { Router } from "express";
import {
    getPendingEvents,
    approveEvent,
    rejectEvent,
    updateUserRole
} from "../controllers/admin.controller";
import { authenticate, authorizeRole } from "../middleware/auth.middleware";

const router = Router();

router.use(authenticate, authorizeRole("admin"));

router.get("/events/pending", getPendingEvents);
router.patch("/events/:id/approve", approveEvent);
router.patch("/events/:id/reject", rejectEvent);
router.patch("/users/:id/role", updateUserRole);

export default router;