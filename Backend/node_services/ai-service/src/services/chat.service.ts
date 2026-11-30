
import { conversationService } from "./conversation.service.js";
import { projectContextService } from "./project-context.service.js";
import { contextBuilderService } from "./context-builder.service.js";
import { textAIService } from "./text-ai.service.js";
import { projectRepository } from "../repositories/project.repository.js";

export class ChatService {
    async sendMessage(
        conversationId: string,
        userId: string,
        content: string,
        token: string
    ): Promise<string> {

        const conversation =
            await conversationService.getConversation(conversationId);

        if (!conversation || conversation.userId !== userId) {
            throw new Error("Conversation not found or access denied.");
        }

        if (!content || !content.trim()) {
            throw new Error("Message content is required.");
        }

        // Récupération du contexte du projet
        const project =
            await projectContextService.getProjectContext(
                conversation.projectId,
                token
            );

        const projectContext =
            contextBuilderService.buildProjectContext(project);

        const history = conversation.messages
            .map(message => `${message.role}: ${message.content}`)
            .join("\n");

        const fullPrompt = `
        Tu es l'assistant intelligent de ZinDarna, spécialisé dans l'aménagement et la décoration intérieure.

        ${projectContext}

        Historique de la conversation :
        ${history || "Aucun message précédent."}

        Nouveau message de l'utilisateur :
        ${content}

        Consignes :
        - Tiens compte du projet et de son budget en dinars tunisiens.
        - Respecte les dimensions réelles de la pièce.
        - Analyse réellement l'image fournie si elle est disponible.
        - Décris uniquement les éléments visibles dans la photo.
        - Tiens compte de l'historique de la conversation.
        - Réponds en français avec des conseils pratiques.
        `;

        await conversationService.addMessage(
            conversationId,
            "user",
            content
        );

        let aiResponse: string;

        // Vérification de la présence d'une photo
        const photo = project.roomPhotos?.[0];

        if (photo) {

            // Récupération de l'image depuis GridFS via Project Service
            const { imageBuffer, contentType } =
                await projectRepository.getProjectPhoto(
                    conversation.projectId,
                    photo.photoId,
                    token
                );

            // Analyse du texte et de l'image par l'IA
            aiResponse = await textAIService.generateTextWithImage(
                fullPrompt,
                imageBuffer,
                contentType
            );

        } else {

            // Génération textuelle si aucune photo n'existe
            aiResponse = await textAIService.generateText(fullPrompt);
        }

        await conversationService.addMessage(
            conversationId,
            "assistant",
            aiResponse
        );

        return aiResponse;
    }
}

export const chatService = new ChatService();
