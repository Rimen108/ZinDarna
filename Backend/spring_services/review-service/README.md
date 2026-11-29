# ZinDarna - Review Service

Service Spring Boot de gestion des avis produits.

## Fonctionnalités incluses
- CRUD des avis dans MongoDB.
- Lecture publique des avis d'un produit.
- Création, modification et suppression réservées aux utilisateurs authentifiés.
- Un utilisateur ne peut modifier/supprimer que ses propres avis.
- Validation de la note (1 à 5) et du commentaire.
- Authentification JWT via Keycloak.
- Publication et consommation d'un événement Kafka `review-created`.
- Enregistrement dans Eureka.
- Exemple d'appel synchrone vers Catalog Service protégé par Circuit Breaker Resilience4j.

## Prérequis
- Java 17
- Maven
- MongoDB sur `localhost:27017`
- Eureka sur `localhost:8761`
- Keycloak sur `localhost:8180`, realm `zin-darna`
- Kafka sur `localhost:9092`

Les ports et URLs sont modifiables dans `src/main/resources/application.properties`.

## Lancement
Depuis le dossier `review-service` :

```powershell
mvn clean install
mvn spring-boot:run
```

Ou lancer `ReviewServiceApplication` depuis IntelliJ.

## Endpoints
| Méthode | URL | Accès |
|---|---|---|
| GET | `/api/reviews/product/{productId}` | Public |
| GET | `/api/reviews/{id}` | Public |
| POST | `/api/reviews` | JWT requis |
| GET | `/api/reviews/my-reviews` | JWT requis |
| PUT | `/api/reviews/{id}` | JWT requis, propriétaire |
| DELETE | `/api/reviews/{id}` | JWT requis, propriétaire |
| GET | `/api/reviews/catalog/products/{productId}` | JWT requis, exemple Circuit Breaker |

### Exemple JSON pour POST /api/reviews
```json
{
  "productId": "ID_DU_PRODUIT",
  "rating": 5,
  "comment": "Très bon produit."
}
```

Envoyer le token Keycloak dans l'en-tête :
```text
Authorization: Bearer VOTRE_ACCESS_TOKEN
```

## Kafka
Le Review Service publie `ReviewCreatedEvent` dans le topic `review-created`.
Le listener présent dans ce projet reçoit cet événement à des fins de démonstration et l'affiche dans les logs. Dans l'architecture finale, les autres services (par exemple Catalog ou Notification) peuvent consommer le même topic avec leurs propres consumer groups.

Kafka doit être démarré avant de tester la publication d'avis. Si Kafka n'est pas disponible, la publication peut échouer : le service n'est pas configuré ici pour ignorer silencieusement cette panne.

## Keycloak
Le projet valide les JWT avec l'issuer configuré :
`http://localhost:8180/realms/zin-darna`

La valeur `authentication.getName()` est utilisée comme identifiant du propriétaire (claim `sub` du JWT). Si votre configuration Keycloak utilise un autre identifiant métier, il faudra adapter ce mapping.

## Circuit Breaker / Catalog
L'exemple `CatalogClient` appelle `GET http://localhost:8082/api/products/{id}` et utilise un Circuit Breaker nommé `catalogService`.
Vérifier que cette route correspond bien à l'endpoint réel de votre Catalog Service. Le fallback retourne une indisponibilité (HTTP 503 via le contrôleur).

## Important avant intégration
Ce ZIP est une base complète de travail générée à partir des critères visibles dans la matrice d'évaluation. La matrice évalue les technologies (Kafka, REST, Circuit Breaker, Keycloak, Eureka, tests/déploiement), mais ne définit pas les règles métier exactes des avis ni les contrats d'événements entre services. Vérifier ces contrats avec le reste du projet avant fusion.
