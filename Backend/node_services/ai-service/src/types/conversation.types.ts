
export type MessageRole = "user" | "assistant";

export interface ConversationMessage {
    role: MessageRole;
    content: string;
    createdAt: Date;
}

export interface Conversation {
    id?: string;
    userId: string;
    projectId: string;
    title: string;
    messages: ConversationMessage[];
    createdAt: Date;
    updatedAt: Date;
}
