
import type { Request, Response } from "express";
import { conversationService } from "../services/conversation.service.js";
import { projectContextService } from "../services/project-context.service.js";

// Récupérer le JWT envoyé par le frontend
function getToken(req: Request): string | null {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
        return null;
    }

    const token = authorization.substring(7).trim();

    return token || null;
}

export async function createConversation(
    req: Request,
    res: Response
): Promise<void> {
    try {
        const token = getToken(req);

        if (!token) {
            res.status(401).json({
                success: false,
                message: "Authentication token is required."
            });
            return;
        }

        const { projectId, title } = req.body;

        if (
            typeof projectId !== "string" ||
            !projectId.trim()
        ) {
            res.status(400).json({
                success: false,
                message: "A valid projectId is required."
            });
            return;
        }

        // Le Project Service vérifie les droits d'accès au projet
        const project = await projectContextService.getProjectContext(
            projectId,
            token
        );

        if (!project.userId) {
            res.status(403).json({
                success: false,
                message: "Project owner could not be identified."
            });
            return;
        }

        // L'identité provient du projet autorisé, pas du Body Android
        const conversationId =
            await conversationService.createConversation(
                project.userId,
                projectId,
                typeof title === "string" && title.trim()
                    ? title.trim()
                    : "Nouvelle conversation"
            );

        res.status(201).json({
            success: true,
            message: "Conversation created successfully!",
            data: { conversationId }
        });

    } catch (error) {
        console.error("Create conversation error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to create conversation."
        });
    }
}

export async function deleteConversation(
    req: Request,
    res: Response
): Promise<void> {
    try {
        const token = getToken(req);

        if (!token) {
            res.status(401).json({
                success: false,
                message: "Authentication token is required."
            });
            return;
        }

        const id = req.params.id;

        if (typeof id !== "string" || !id.trim()) {
            res.status(400).json({
                success: false,
                message: "Invalid conversation ID."
            });
            return;
        }

        const conversation = await conversationService.getConversation(id);

        if (!conversation) {
            res.status(404).json({
                success: false,
                message: "Conversation not found."
            });
            return;
        }

        // Vérifier que le JWT donne accès au projet de cette conversation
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

        const deleted = await conversationService.deleteConversation(
            id,
            project.userId
        );

        if (!deleted) {
            res.status(404).json({
                success: false,
                message: "Conversation not found or access denied."
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Conversation deleted successfully!"
        });

    } catch (error) {
        console.error("Delete conversation error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to delete conversation."
        });
    }
}

export async function getConversationsByProject(
    req: Request,
    res: Response
): Promise<void> {
    try {
        const token = getToken(req);

        if (!token) {
            res.status(401).json({
                success: false,
                message: "Authentication token is required."
            });
            return;
        }

        const projectId = req.params.projectId;

        if (
            typeof projectId !== "string" ||
            !projectId.trim()
        ) {
            res.status(400).json({
                success: false,
                message: "Invalid project ID."
            });
            return;
        }

        // Vérifier l'accès au projet avec le JWT
        const project = await projectContextService.getProjectContext(
            projectId,
            token
        );

        const conversations =
            await conversationService.getConversationsByProject(
                projectId,
                project.userId
            );

        res.status(200).json({
            success: true,
            data: conversations
        });

    } catch (error) {
        console.error("Get project conversations error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve project conversations."
        });
    }
}
