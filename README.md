# SmartHub — AI Learning App

Une application Angular 17+ complète et design pour apprendre l'intégration de l'IA avec Gemini.

## Prérequis
- Node.js
- Angular CLI
- Clé d'API Gemini

## Comment démarrer
1. Clonez ce dépôt.
2. Exécutez `npm install` pour installer toutes les dépendances.
3. Obtenez une clé API Gemini sur [Google AI Studio](https://aistudio.google.com/).
4. Ouvrez le fichier `src/environments/environment.ts` et ajoutez-y votre clé API remplacée dans `geminiApiKey`.
5. Lancez l'application en développement avec la commande `npm start` (ou `ng serve`).
6. Rendez-vous sur `http://localhost:4200/` pour explorer SmartHub.

## Fonctionnalités (pages)
- **Tableau de Bord** (`/`) : Accueil pour naviguer vers les différentes sections.
- **Chat** (`/chat`) : Une interface de conversation naturelle avec l'IA.
- **Résumeur de texte** (`/summarizer`) : Convertit de longs textes en simples résumés.
- **Analyseur d'Image** (`/image-analyzer`) : Chargez une image pour que la Vision IA la décrive.
- **FAQ Intelligente** (`/faq`) : Obtenez dynamiquement des réponses à vos questions Angular à la volée.
