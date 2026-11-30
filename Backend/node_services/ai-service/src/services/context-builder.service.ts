
import type { ProjectContext } from "../types/project-context.types.js";

export class ContextBuilderService {

    buildProjectContext(project: ProjectContext): string {

        const surface =
            project.length !== null && project.width !== null
                ? project.length * project.width
                : null;

        return `
INFORMATIONS DU PROJET ZINDARNA

Nom du projet : ${project.name ?? "Non renseigné"}

Type de pièce : ${project.roomType ?? "Non renseigné"}

Dimensions :
- Longueur : ${project.length ?? "Non renseignée"} m
- Largeur : ${project.width ?? "Non renseignée"} m
- Hauteur : ${project.height ?? "Non renseignée"} m
- Surface : ${surface !== null ? `${surface} m²` : "Non calculable"}

Budget :
- Montant : ${project.budget ?? "Non renseigné"}
- Devise : Dinar tunisien (TND / DT)
- Le budget représente le montant disponible pour ce projet.
- Ne jamais convertir le budget vers une autre devise.

Style de décoration : ${project.decorationStyle ?? "Non renseigné"}

Description du projet :
${project.description ?? "Aucune description"}

Photos disponibles : ${project.roomPhotos.length}

Produits sélectionnés :
${project.selectedProducts.length > 0
    ? project.selectedProducts.map(product =>
        `- Produit ID : ${product.productId}, Quantité : ${product.quantity ?? 1}, Statut : ${product.status ?? "Non renseigné"}`
    ).join("\n")
    : "Aucun produit sélectionné"}

RÈGLES IMPORTANTES :
- Toutes les dimensions sont exprimées en mètres.
- Le budget est exprimé en dinars tunisiens (DT).
- Ne jamais inventer ni convertir le budget.
- Respecter les dimensions réelles de la pièce.
- Si une information manque, ne pas la supposer.
`;
    }
}

export const contextBuilderService = new ContextBuilderService();
