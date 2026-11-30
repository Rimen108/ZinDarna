import { textAIService } from "./text-ai.service.js";

export class AIService {

    async testCloudflareConnection(): Promise<string> {
        return await textAIService.generateText(
            "Reply with exactly: ZinDarna AI connected!"
        );
    }

    async generateText(prompt: string): Promise<string> {
    return await textAIService.generateText(prompt);
}

    async healthCheck(): Promise<string> {
        return "ZinDarna AI Service is running!";
    }

    
}

export const aiService = new AIService();