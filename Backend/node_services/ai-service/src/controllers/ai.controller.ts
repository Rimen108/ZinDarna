
import axios from "axios";
import type { Request, Response } from "express";
import { aiService } from "../services/ai.service.js";
import { projectAIService } from "../services/project-ai.service.js";

export const healthCheck = async (
    req: Request,
    res: Response
): Promise<void> => {

    const message = await aiService.healthCheck();

    res.status(200).json({
        success: true,
        message: message
    });

};


export const testCloudflare = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const result = await aiService.testCloudflareConnection();

        res.status(200).json({
            success: true,
            message: "Cloudflare AI connection successful!",
            data: result
        });
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error("Cloudflare API error:", {
                status: error.response?.status,
                data: JSON.stringify(error.response?.data, null, 2)
            });
        } else {
            console.error(
                "Unexpected error:",
                error instanceof Error ? error.message : "Unknown error"
            );
        }

        res.status(500).json({
            success: false,
            message: "Cloudflare AI connection failed!"
        });
    }
};

export const generateText = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { prompt } = req.body;

        if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
            res.status(400).json({
                success: false,
                message: "A valid prompt is required."
            });
            return;
        }

        const result = await aiService.generateText(prompt);

        res.status(200).json({
            success: true,
            message: "Text generated successfully!",
            data: result
        });

    } catch (error) {
        console.error(
            "Text generation error:",
            error instanceof Error ? error.message : "Unknown error"
        );

        res.status(500).json({
            success: false,
            message: "Text generation failed!"
        });
    }
};

export const generateProjectAdvice = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {
        // Récupérer le JWT depuis le header Authorization
        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith("Bearer ")) {
            res.status(401).json({
                success: false,
                message: "Authentication token is required."
            });
            return;
        }

        const token = authorization.substring(7);

        const { projectId, prompt } = req.body;

        if (
            !projectId ||
            typeof projectId !== "string" ||
            !projectId.trim()
        ) {
            res.status(400).json({
                success: false,
                message: "A valid projectId is required."
            });
            return;
        }

        if (
            !prompt ||
            typeof prompt !== "string" ||
            !prompt.trim()
        ) {
            res.status(400).json({
                success: false,
                message: "A valid prompt is required."
            });
            return;
        }

        const result = await projectAIService.generateProjectAdvice(
            projectId,
            prompt,
            token
        );

        res.status(200).json({
            success: true,
            message: "Project advice generated successfully!",
            data: result
        });

    } catch (error) {

        console.error(
            "Project AI advice error:",
            error instanceof Error ? error.message : "Unknown error"
        );

        res.status(500).json({
            success: false,
            message: "Failed to generate project advice."
        });
    }
};
