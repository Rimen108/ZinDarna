
import type { Request, Response } from "express";
import { chatService } from "../services/chat.service.js";
import { conversationService } from "../services/conversation.service.js";
import { projectContextService } from "../services/project-context.service.js";

export async function sendMessage(
    req: Request,
    res: Response
): Promise<void> {
    try {
        const conversationId = req.params.id;
        const { content } = req.body;

        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith("Bearer ")) {
            res.status(401).json({
                success: false,
                message: "Authentication token is required."
            });
            return;
        }

        const token = authorization.substring(7).trim();

        if (!token) {
            res.status(401).json({
                success: false,
                message: "Authentication token is required."
            });
            return;
        }

        if (typeof conversationId !== "string" || !conversationId.trim()) {
            res.status(400).json({
                success: false,
                message: "Invalid conversation ID."
            });
            return;
        }

        if (typeof content !== "string" || !content.trim()) {
            res.status(400).json({
                success: false,
                message: "Message content is required."
            });
            return;
        }

        const conversation =
            await conversationService.getConversation(conversationId);

        if (!conversation) {
            res.status(404).json({
                success: false,
                message: "Conversation not found."
            });
            return;
        }

        const project = await projectContextService.getProjectContext(
            conversation.projectId,
            token
        );

        if (project.userId !== conversation.userId) {
            res.status(403).json({
                success: false,
                message: "Access denied."
            });
            return;
        }

        const response = await chatService.sendMessage(
            conversationId,
            project.userId,
            content,
            token
        );

        res.status(200).json({
            success: true,
            message: "AI response generated successfully!",
            data: {
                response
            }
        });

    } catch (error) {
        console.error("Send message error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to generate AI response."
        });
    }
}
