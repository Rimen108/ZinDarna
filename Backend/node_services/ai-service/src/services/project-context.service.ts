
import { projectRepository } from "../repositories/project.repository.js";
import type { ProjectContext } from "../types/project-context.types.js";

export class ProjectContextService {

    async getProjectContext(
        projectId: string,
        token: string
    ): Promise<ProjectContext> {

        if (!projectId || !projectId.trim()) {
            throw new Error("A valid project ID is required.");
        }

        const project = await projectRepository.getProjectById(
            projectId,
            token
        );

        return project;
    }
}

export const projectContextService = new ProjectContextService();
