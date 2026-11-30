
import axios from "axios";
import { aiConfig } from "../config/ai.config.js";
import type { ProjectContext } from "../types/project-context.types.js";

export class ProjectRepository {

    private readonly client = axios.create({
        baseURL: aiConfig.projectService.baseUrl,
        timeout: 15000,
        headers: {
            "Content-Type": "application/json"
        }
    });

    async getProjectById(
        projectId: string,
        token: string
    ): Promise<ProjectContext> {

        const response = await this.client.get<ProjectContext>(
            `/api/projects/${projectId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        return response.data;
    }

    async getProjectPhoto(
        projectId: string,
        photoId: string,
        token: string
    ): Promise<{ imageBuffer: Buffer; contentType: string }> {

        const response = await this.client.get(
            `/api/projects/${projectId}/photos/${photoId}/image`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                responseType: "arraybuffer"
            }
        );

       return {
    imageBuffer: Buffer.from(response.data),
    contentType: String(
        response.headers["content-type"] || "application/octet-stream"
    )
};
    }
}

export const projectRepository = new ProjectRepository();
