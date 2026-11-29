import Notification from "../models/Notification.js";

// Create a notification
const createNotification = async (data) => {
    const notification = new Notification({
        userId: data.userId,
        actorId: data.actorId || null,
        type: data.type,
        title: data.title,
        message: data.message,
        relatedEntityId: data.relatedEntityId || null
    });

    return await notification.save();
};

// Get notifications belonging to one user
const getUserNotifications = async (userId) => {
    return await Notification.find({ userId })
        .sort({ createdAt: -1 });
};

// Count unread notifications
const getUnreadCount = async (userId) => {
    return await Notification.countDocuments({
        userId,
        isRead: false
    });
};

// Mark a notification as read
const markAsRead = async (notificationId, userId) => {
    return await Notification.findOneAndUpdate(
        {
            _id: notificationId,
            userId: userId
        },
        {
            isRead: true
        },
        {
            returnDocument: "after"
        }
    );
};

// Export service functions
export {
    createNotification,
    getUserNotifications,
    getUnreadCount,
    markAsRead
};
