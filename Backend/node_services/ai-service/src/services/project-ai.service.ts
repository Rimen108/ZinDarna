
import { projectContextService } from "./project-context.service.js";
import { contextBuilderService } from "./context-builder.service.js";
import { textAIService } from "./text-ai.service.js";

export class ProjectAIService {

    async generateProjectAdvice(
        projectId: string,
        prompt: string,
        token: string
    ): Promise<string> {

        // 1. Récupérer les données du projet
        const project = await projectContextService.getProjectContext(
            projectId,
            token
        );

        // 2. Construire le contexte du projet
        const projectContext = contextBuilderService.buildProjectContext(project);

        // 3. Construire le prompt complet
        const fullPrompt = `
Tu es l'assistant intelligent de ZinDarna,
une application spécialisée dans l'aménagement
et la décoration intérieure.

Tu dois impérativement tenir compte des données
réelles du projet fournies ci-dessous.

${projectContext}

Question de l'utilisateur :
${prompt}

Consignes :
- Propose des solutions adaptées aux dimensions réelles.
- Respecte le budget du projet.
- Respecte le style de décoration choisi.
- Donne des conseils pratiques et réalisables.
- Réponds en français.
`;

        // 4. Envoyer le prompt à l'IA
        return await textAIService.generateText(fullPrompt);
    }
}

export const projectAIService = new ProjectAIService();
