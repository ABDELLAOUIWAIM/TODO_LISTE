# ✅ MA To-Do List 


Une application de gestion de tâches robuste construite avec Node.js et Express, offrant une interface web dynamique et une API RESTful complète.


##  Fonctionnalités

-   **Interface Web (EJS)**
    -   **Gestion complète** : Ajouter, modifier, cocher comme terminé et supprimer des tâches.
    -   **Moteur de recherche** : Filtrage puissant par mot-clé, catégorie et date d'échéance.
    -   **Design Responsive** : Interface propre et moderne utilisant Bootstrap 5.
    -   **Mode Édition** : Modification des tâches "en place" via JavaScript pour une expérience utilisateur fluide.

-   ** API RESTful**
    -   **Points d'entrée standardisés** : Support complet des méthodes HTTP (`GET`, `POST`, `PUT`, `DELETE`).
    -   **Manipulation par date** : Endpoints spécifiques pour récupérer, modifier ou supprimer des groupes de tâches par date.
    -   **Format JSON** : Communication fluide pour une intégration avec Postman, des applications front-end (React, Vue), ou des clients tiers.

##  Stack Technique

-   **Backend** : Node.js, Express.js
-   **Frontend** : EJS (Embedded JavaScript), Bootstrap 5, JavaScript (Vanilla)
-   **Stockage** : JSON (Persistance locale via le module natif `fs`)
-   **Outils de test** : Postman

##  Installation et Démarrage

### Prérequis

-   [Node.js](https://nodejs.org/) 
-   [npm](https://www.npmjs.com/)

### Installation


# 1. Cloner ou créer le dossier
mkdir todo-list && cd todo-list

# 2. Installer les dépendances
npm init -y
npm install express ejs

# 4. Lancer
node app.js
      `http://localhost:3000`

##  Documentation de l'API

L'API est accessible via le préfixe `/api`.

### Base URL

`http://localhost:3000/api`

### Endpoints


`GET`   - `/tasks`    : Récupérer toutes les tâches. 
`GET`   - `/tasks/:id`: Récupérer une tâche spécifique par son ID. 
`POST`  - `/tasks`    : Créer une nouvelle tâche. 
`PUT`   - `/tasks/:id`: Remplacer complètement une tâche. 
`PATCH` - `/tasks/:id`:  Mettre à jour partiellement une tâche. 
`DELETE`- `/tasks/:id`: Supprimer une tâche. 

#### Endpoints Spécifiques par Date

|`GET` - `/tasks/date/:yyyy-mm-dd` : Récupérer les tâches pour une date (ex: `/tasks/date/2024-12-25`). 
 `DELETE` - `/tasks/date/:yyyy-mm-dd` : Supprimer toutes les tâches d'une date spécifique. 


##  Structure du Projet (Aperçu)

TODO-LIST/
├── node_modules/           # Dépendances installées (généré par npm)
├── views/                  # Templates EJS
│   └── index.ejs          # Page principale de l'interface web
├── app.js                  # Point d'entrée principal du serveur
├── data.json               # Fichier de stockage des tâches (base de données JSON)
├── package-lock.json       # Version verrouillée des dépendances
├── package.json            # Configuration du projet et dépendances
└── README.md               # Documentation du projet

