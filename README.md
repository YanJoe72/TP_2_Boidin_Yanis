# TP 3 - Base de donnees et ORM

API Express connectee a MongoDB avec Mongoose pour gerer des utilisateurs de maniere persistante.


## Objectifs

- Connecter l'API du TP precedent a MongoDB
- Utiliser Mongoose comme ORM
- Conserver les memes routes, codes HTTP et formats de reponse
- Rendre les donnees persistantes apres redemarrage du serveur
- Tester les endpoints avec Postman

## Lancer le projet

Prerequis :

- MongoDB doit etre lance en local

Installation et demarrage :

```bash
cd backend
npm install
npm run seed
npm run dev
```

Le serveur demarre sur :

```text
http://localhost:3001
```

## Variables d'environnement

Fichier : `backend/.env`

```env
MONGO_URI=mongodb://localhost:27017/tp_seance3
PORT=3001
```

## Structure du projet

```text
backend/
├── config/
│   └── db.js
├── controllers/
│   └── userController.js
├── data/
│   └── seed.js
├── models/
│   └── userModel.js
├── routes/
│   └── users.js
├── .env
└── server.js
```

## Modele User

```json
{
  "_id": "6601f2b8c8f3a5b9b6f0a123",
  "name": "Alice Martin",
  "email": "alice@example.com",
  "role": "admin",
  "createdAt": "2024-01-15T00:00:00.000Z"
}
```

## Endpoints

- `GET /api/users`
- `GET /api/users/:id`
- `POST /api/users`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`

## Reponse attendue pour `GET /api/users`

```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "6601f2b8c8f3a5b9b6f0a123",
      "name": "Alice Martin",
      "email": "alice@example.com",
      "role": "admin",
      "createdAt": "2024-01-15T00:00:00.000Z"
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

## Codes HTTP geres

- `200 OK`
- `201 Created`
- `204 No Content`
- `400 Bad Request`
- `404 Not Found`
- `409 Conflict`
- `500 Internal Server Error`

## Tests Postman

Scenario principal :

1. `GET /api/users` : verifier `count: 3` apres le seed
2. `POST /api/users` : creer un utilisateur et recuperer son `_id`
3. `GET /api/users/:id` : recuperer cet utilisateur
4. `PUT /api/users/:id` : modifier un champ
5. `GET /api/users` : verifier `count: 4`
6. `DELETE /api/users/:id` : supprimer l'utilisateur
7. `GET /api/users/:id` : verifier le retour en `404`

Cas d'erreur :

- `POST /api/users` avec email deja existant : `409`
- `GET /api/users/123` : `400`
- `GET /api/users/000000000000000000000000` : `404`
- `PUT /api/users/123` : `400`
- `DELETE /api/users/123` : `400`

Test de persistance :

1. creer un utilisateur via `POST`
2. noter son `_id`
3. redemarrer le serveur
4. faire `GET /api/users/:id`
5. verifier que l'utilisateur existe toujours

## Architecture

- `config/db.js` : connexion MongoDB
- `models/userModel.js` : schema Mongoose
- `controllers/userController.js` : logique HTTP en `async/await`
- `routes/users.js` : declaration des routes
- `data/seed.js` : insertion des donnees initiales

## Livrables attendus

- API Express connectee a MongoDB avec les 5 routes CRUD
- Schema Mongoose avec les contraintes demandees
- Controller async/await avec gestion des erreurs `400`, `404`, `409`, `500`
- Script `data/seed.js` fonctionnel
- Fichier `.env` ignore par Git
- Captures Postman des tests
- Repo Git avec `README`
