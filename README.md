# TP 3 - Base de donnees, ORM et interface React

Projet compose d'une API Express connectee a MongoDB avec Mongoose, plus un frontend React/Vite pour gerer les utilisateurs depuis une interface web.

## Objectifs

- Connecter l'API a MongoDB
- Utiliser Mongoose pour la persistance des utilisateurs
- Conserver un CRUD complet avec les bons codes HTTP
- Ajouter un frontend React pour manipuler les utilisateurs sans Postman
- Permettre l'ajout, la modification, la suppression et le filtrage des utilisateurs

## Stack

- Backend : Node.js, Express, MongoDB, Mongoose
- Frontend : React, Vite, Axios

## Lancer le projet

Prerequis :

- MongoDB doit etre lance en local
- Node.js et npm doivent etre installes

### 1. Lancer le backend

```bash
cd backend
npm install
npm run seed
npm run dev
```

Le serveur backend demarre sur :

```text
http://localhost:3001
```

### 2. Lancer le frontend

Dans un second terminal :

```bash
cd frontend
npm install
npm run dev
```

Le frontend Vite demarre generalement sur :

```text
http://localhost:5173
```

## Variables d'environnement

Fichier : `backend/.env`

```env
MONGO_URI=mongodb://localhost:27017/tp_seance3
PORT=3001
```

## Fonctionnalites

### Backend

- `GET /api/users`
- `GET /api/users/:id`
- `POST /api/users`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`
- Validation Mongoose
- Gestion des erreurs `400`, `404`, `409`, `500`
- Donnees persistantes dans MongoDB

### Frontend

- Affichage de la liste des utilisateurs
- Ajout d'un utilisateur
- Modification d'un utilisateur existant
- Suppression avec confirmation
- Filtre par role : `all`, `admin`, `user`
- Messages de succes et d'erreur
- Formulaire reutilise pour la creation et la mise a jour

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

frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── UserCard.jsx
│   │   ├── UserForm.jsx
│   │   └── UserList.jsx
│   ├── services/
│   │   └── userService.js
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── vite.config.js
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

## Architecture

- `backend/config/db.js` : connexion MongoDB
- `backend/models/userModel.js` : schema Mongoose
- `backend/controllers/userController.js` : logique HTTP en `async/await`
- `backend/routes/users.js` : declaration des routes
- `backend/data/seed.js` : insertion des donnees initiales
- `frontend/src/App.jsx` : orchestration des etats et des actions CRUD
- `frontend/src/components/UserForm.jsx` : formulaire d'ajout et de modification
- `frontend/src/components/UserList.jsx` : affichage de la liste
- `frontend/src/components/UserCard.jsx` : carte utilisateur
- `frontend/src/services/userService.js` : appels HTTP vers l'API

## Livrables

- API Express connectee a MongoDB avec les 5 routes CRUD
- Schema Mongoose avec les contraintes demandees
- Interface React reliee a l'API
- Script `data/seed.js` fonctionnel
- Fichier `.env` ignore par Git
- Captures Postman des tests
- Repo Git avec `README`
