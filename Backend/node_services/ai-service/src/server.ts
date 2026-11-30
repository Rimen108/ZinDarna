
import "dotenv/config";
import express from "express";
import aiRoutes from "./routes/ai.routes.js";
import { connectMongoDB } from "./config/mongodb.config.js";
import { eurekaClient } from "./config/eureka.config.js";

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.use("/api/ai", aiRoutes);

async function startServer() {
    try {
        // Connexion MongoDB avant le démarrage du serveur
        await connectMongoDB();

        app.listen(PORT, () => {
            console.log("================================");
            console.log("       ZinDarna AI Service");
            console.log("================================");
            console.log(`Server running on port ${PORT}`);
            console.log(
                "Cloudflare Account ID:",
                process.env.CLOUDFLARE_ACCOUNT_ID ? "OK" : "MISSING"
            );
            console.log(
                "Cloudflare API Token:",
                process.env.CLOUDFLARE_API_TOKEN ? "OK" : "MISSING"
            );
        });
        eurekaClient.start((error) => {
        if (error) {
            console.error("Eureka registration failed:", error);
        } else {
            console.log("AI Service registered with Eureka");
        }
    });

    } catch (error) {
        console.error("AI Service startup failed:", error);
        process.exit(1);
    }
}

startServer();
