# TP 2 - API REST Users

API REST réalisée avec Express pour gérer une liste d'utilisateurs en mémoire.

## Objectifs

- Comprendre les méthodes HTTP `GET`, `POST`, `PUT`, `DELETE`
- Maîtriser les principes REST et CRUD
- Structurer une API Express avec des routes organisées
- Tester les endpoints avec Postman ou Insomnia
- Gérer les erreurs et retourner des réponses HTTP appropriées

Durée estimée : `3h`  
Niveau : `Intermédiaire`  
Prérequis : `TP Séance 1 terminé (Node.js, Express, React Hello World)`

## Lancer le projet

```bash
cd backend
npm install
npm run dev
```

Le serveur démarre sur :

```text
http://localhost:3001
```

## Structure du projet

```text
backend/
├── controllers/
│   └── userController.js
├── data/
│   └── users.js
├── models/
│   └── userModel.js
├── routes/
│   └── users.js
├── package.json
└── server.js
```

## Modèle User

```json
{
  "id": 1,
  "name": "Alice Martin",
  "email": "alice@example.com",
  "role": "admin",
  "createdAt": "2024-01-15"
}
```

## Endpoints à implémenter

- `GET /api/users` : lister tous les users
- `GET /api/users/:id` : obtenir un user par id
- `POST /api/users` : créer un nouveau user
- `PUT /api/users/:id` : mettre à jour un user
- `DELETE /api/users/:id` : supprimer un user

## Réponse attendue pour `GET /api/users`

```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 1,
      "name": "Alice Martin",
      "email": "alice@example.com",
      "role": "admin",
      "createdAt": "2024-01-15"
    }
  ]
}
```

## Corps attendu pour `POST /api/users`

```json
{
  "name": "Bob Dupont",
  "email": "bob@example.com",
  "role": "user"
}
```

## Codes HTTP gérés

- `200 OK`
- `201 Created`
- `204 No Content`
- `400 Bad Request`
- `404 Not Found`
- `500 Internal Server Error`

## Scénario de test Postman

Tests à exécuter dans cet ordre :

1. `GET /api/users` : vérifier que les 3 utilisateurs initiaux sont présents
2. `POST /api/users` : créer un utilisateur
3. `GET /api/users/:id` : récupérer l'utilisateur créé
4. `PUT /api/users/:id` : modifier son rôle
5. `GET /api/users` : vérifier que la liste contient 4 utilisateurs
6. `DELETE /api/users/:id` : supprimer l'utilisateur créé
7. `GET /api/users/:id` : vérifier le retour en `404`

## Cas d'erreur à tester

- `POST /api/users` sans `name` ni `email` : `400`
- `GET /api/users/9999` : `404`
- `PUT /api/users/9999` : `404`
- `DELETE /api/users/9999` : `404`

## Architecture MVC

- `models/userModel.js` : données et logique métier
- `controllers/userController.js` : traitement des requêtes HTTP
- `routes/users.js` : déclaration des URLs

## Livrables attendus

- API Express fonctionnelle avec les 5 routes CRUD
- Validation des données et gestion des erreurs (`400`, `404`)
- Capture d'écran ou export Postman des 7 tests du scénario complet
- Repo git avec `README` / captures / code
