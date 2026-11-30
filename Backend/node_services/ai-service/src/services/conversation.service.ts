
import { conversationRepository } from "../repositories/conversation.repository.js";
import type { Conversation, ConversationMessage } from "../types/conversation.types.js";

export class ConversationService {

    async createConversation(
        userId: string,
        projectId: string,
        title: string
    ): Promise<string> {

        const now = new Date();

        const conversation: Conversation = {
            userId,
            projectId,
            title,
            messages: [],
            createdAt: now,
            updatedAt: now
        };

        return await conversationRepository.create(conversation);
    }

    async getConversation(id: string): Promise<Conversation | null> {
        return await conversationRepository.findById(id);
    }

    async deleteConversation(
        id: string,
        userId: string
    ): Promise<boolean> {
        return await conversationRepository.deleteById(id, userId);
    }

    async addMessage(
        id: string,
        role: "user" | "assistant",
        content: string
    ): Promise<boolean> {

        const message: ConversationMessage = {
            role,
            content,
            createdAt: new Date()
        };

        return await conversationRepository.addMessage(id, message);
    }

    async getConversationsByProject(
        projectId: string,
        userId: string
    ): Promise<Conversation[]> {
        return await conversationRepository.findByProjectId(
            projectId,
            userId
        );
    }
}

export const conversationService = new ConversationService();
