import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authMiddleware from "./middleware/authMiddleware.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import errorHandler from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN
}));

app.use(express.json());

// Public health check
app.get("/api/notifications/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        service: "notification-service",
        message: "Notification Service is running!"
    });
});

// Protected authentication test endpoint
app.get("/api/notifications/me", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "Authentication successful!",
        user: req.user
    });
});

// Protected notification routes
app.use("/api/notifications", notificationRoutes);

app.get("/", (req, res) => {
    res.send("ZIN DARNA Notification Service");
});

// Centralized error handling
app.use(errorHandler);

const PORT = process.env.PORT || 8087;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Notification Service running on port ${PORT}`);
    });
};

startServer();
