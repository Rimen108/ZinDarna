import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import requireRole from "../middleware/roleMiddleware.js";

import {
    create,
    getMine,
    getUnread,
    markRead
} from "../controllers/notificationController.js";

const router = express.Router();

router.use(authMiddleware);

// Create notification (ADMIN only for now)
router.post("/", requireRole("ADMIN"), create);

// Get current user's notifications
router.get("/", getMine);

// Get unread notification count
router.get("/unread/count", getUnread);

// Mark notification as read
router.patch("/:id/read", markRead);

export default router;