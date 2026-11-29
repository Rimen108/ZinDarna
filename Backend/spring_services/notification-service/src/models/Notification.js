import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            required: true,
            index: true
        },

        actorId: {
            type: String,
            default: null
        },

        type: {
            type: String,
            required: true,
            enum: [
                "ORDER_UPDATE",
                "NEW_MESSAGE",
                "NEW_LIKE",
                "NEW_FOLLOW",
                "PROJECT_UPDATE",
                "SYSTEM"
            ]
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        message: {
            type: String,
            required: true,
            trim: true
        },

        relatedEntityId: {
            type: String,
            default: null
        },

        isRead: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

const Notification = mongoose.model(
    "Notification",
    notificationSchema
);

export default Notification;