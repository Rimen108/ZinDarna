
import {
    createNotification,
    getUserNotifications,
    getUnreadCount,
    markAsRead
} from "../services/notificationService.js";

const ALLOWED_TYPES = [
    "ORDER_UPDATE",
    "NEW_MESSAGE",
    "NEW_LIKE",
    "NEW_FOLLOW",
    "PROJECT_UPDATE",
    "SYSTEM"
];

const create = async (req, res, next) => {
    try {
        const {
            userId,
            actorId,
            type,
            title,
            message,
            relatedEntityId
        } = req.body;

        if (!userId || !type || !title || !message) {
            return res.status(400).json({
                message: "userId, type, title and message are required."
            });
        }

        if (
            typeof userId !== "string" ||
            typeof type !== "string" ||
            typeof title !== "string" ||
            typeof message !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid notification data types."
            });
        }

        if (actorId != null && typeof actorId !== "string") {
            return res.status(400).json({
                message: "actorId must be a string."
            });
        }

        if (
            relatedEntityId != null &&
            typeof relatedEntityId !== "string"
        ) {
            return res.status(400).json({
                message: "relatedEntityId must be a string."
            });
        }

        if (!ALLOWED_TYPES.includes(type)) {
            return res.status(400).json({
                message: "Invalid notification type."
            });
        }

        if (
            !userId.trim() ||
            !title.trim() ||
            !message.trim() ||
            userId.length > 100 ||
            title.length > 100 ||
            message.length > 500
        ) {
            return res.status(400).json({
                message: "Notification fields are empty or exceed the allowed length."
            });
        }

        const notification = await createNotification({
            userId: userId.trim(),
            actorId: actorId?.trim() || null,
            type,
            title: title.trim(),
            message: message.trim(),
            relatedEntityId: relatedEntityId?.trim() || null
        });

        res.status(201).json({
            message: "Notification created successfully!",
            notification
        });

    } catch (error) {
        next(error);
    }
};

const getMine = async (req, res, next) => {
    try {
        const notifications = await getUserNotifications(req.user.id);

        res.status(200).json({
            count: notifications.length,
            notifications
        });
    } catch (error) {
        next(error);
    }
};

const getUnread = async (req, res, next) => {
    try {
        const count = await getUnreadCount(req.user.id);

        res.status(200).json({
            unreadCount: count
        });
    } catch (error) {
        next(error);
    }
};

const markRead = async (req, res, next) => {
    try {
        const notification = await markAsRead(
            req.params.id,
            req.user.id
        );

        if (!notification) {
            return res.status(404).json({
                message: "Notification not found."
            });
        }

        res.status(200).json({
            message: "Notification marked as read.",
            notification
        });
    } catch (error) {
        next(error);
    }
};

export {
    create,
    getMine,
    getUnread,
    markRead
};
