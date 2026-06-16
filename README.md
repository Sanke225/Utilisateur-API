# Application Liste Utilisateurs

Application React qui récupère et affiche une liste d'utilisateurs depuis l'API JSONPlaceholder.

## Description

Cette application utilise React avec les hooks useState et useEffect pour récupérer des données d'utilisateurs via axios et les afficher dans une interface moderne.

## Technologies utilisées

- React avec Hooks (useState, useEffect)
- Axios pour les requêtes HTTP
- API JSONPlaceholder

## Fonctionnalités

- Récupération automatique des utilisateurs au chargement
- Affichage des informations utilisateurs en cartes
- Design moderne et responsive
- Message de chargement pendant la récupération des données

## Structure du projet

```
src/
├── App.js              Composant principal
├── UserList.js         Composant qui récupère et affiche les utilisateurs
└── App.css             Styles de l'application
```

## Informations affichées pour chaque utilisateur

- Nom complet
- Nom d'utilisateur
- Email
- Téléphone
- Ville
- Site web
- Entreprise

## Installation et lancement

### Installer les dépendances
```
npm install
```

### Lancer l'application
```
npm start
```

L'application s'ouvre sur http://localhost:3000

## API utilisée

https://jsonplaceholder.typicode.com/users
