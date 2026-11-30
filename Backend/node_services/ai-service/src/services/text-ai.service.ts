import { cloudflareClient } from "../providers/cloudflare.provider.js";

export class TextAIService {

    async generateText(prompt: string): Promise<string> {

        const response = await cloudflareClient.post(
            "/@cf/google/gemma-4-26b-a4b-it",
            {
                messages: [
                    {
                        role: "user",
                        content: prompt
                    }
                ]
            }
        );
  

    return response.data.result.choices[0].message.content;    }


    async generateTextWithImage(
    prompt: string,
    imageBuffer: Buffer,
    contentType: string
): Promise<string> {

    const base64Image = imageBuffer.toString("base64");

    const response = await cloudflareClient.post(
        "/@cf/google/gemma-4-26b-a4b-it",
        {
            messages: [
                {
                    role: "user",
                    content: [
                        {
                            type: "text",
                            text: prompt
                        },
                        {
                            type: "image_url",
                            image_url: {
                                url: `data:${contentType};base64,${base64Image}`
                            }
                        }
                    ]
                }
            ]
        }
    );

    return response.data.result.choices[0].message.content;
}
}

export const textAIService = new TextAIService();