# ⚔️ Forge de Héros — Application React

Interface publique de gestion de personnages D&D, consommant l'API Symfony.

## Prérequis

- Node.js 18+
- L'API Symfony qui tourne sur `http://localhost:8000`

## Installation

```bash
# 1. Créer le projet Vite
npm create vite@latest forge-de-heros-react -- --template react
cd forge-de-heros-react

# 2. Installer les dépendances
npm install

# 3. Copier les fichiers src/ fournis dans ce dossier
#    (remplacez les fichiers générés par Vite)

# 4. Lancer l'application
npm run dev
```

L'app est accessible sur **http://localhost:5173**

## Structure du projet

```
src/
├── api.js                     # Toutes les fonctions d'appel API
├── App.jsx                    # Composant racine + navigation par state
├── main.jsx                   # Point d'entrée
├── index.css                  # Thème global D&D (sombre/or)
├── components/
│   ├── Navbar.jsx             # Barre de navigation
│   └── CharacterCard.jsx      # Carte personnage réutilisable
└── pages/
    ├── CharacterList.jsx      # Liste + filtres + tri
    ├── CharacterDetail.jsx    # Détail personnage + stats + barres
    ├── PartyList.jsx          # Liste des groupes
    └── PartyDetail.jsx        # Détail groupe + membres
```

## Configuration CORS (côté Symfony)

Pour que React puisse appeler l'API, installez NelmioCorsBundle :

```bash
composer require nelmio/cors-bundle
```

Dans `config/packages/nelmio_cors.yaml` :

```yaml
nelmio_cors:
  defaults:
    origin_regex: true
    allow_origin: ['%env(CORS_ALLOW_ORIGIN)%']
    allow_methods: ['GET', 'OPTIONS']
    allow_headers: ['Content-Type', 'Authorization']
    max_age: 3600
  paths:
    '^/api/':
      allow_origin: ['http://localhost:5173']
      allow_headers: ['Content-Type']
      allow_methods: ['GET', 'OPTIONS']
      max_age: 3600
```

## Navigation

La navigation fonctionne sans react-router : un `state` dans `App.jsx` stocke
la page courante et l'id sélectionné.

| Page | State |
|------|-------|
| Liste personnages | `page = 'characters'` |
| Détail personnage | `page = 'character-detail'`, `selectedId = X` |
| Liste groupes | `page = 'parties'` |
| Détail groupe | `page = 'party-detail'`, `selectedId = X` |
