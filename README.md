# FanBase Studio Ghibli

Catalogue des films du Studio Ghibli, avec leurs personnages et leurs lieux, fait avec l'API [Ghibli API](https://ghibliapi.vercel.app/).

Site en ligne : https://liamogu.github.io/projet-react-tbdc/

## Technos

- React 19 avec Vite
- React Router
- axios

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:5173/projet-react-tbdc/

## Pages

- `/` : accueil
- `/catalogue` : liste des films, avec une recherche par titre, un filtre par réalisateur et un tri par titre ou par année
- `/catalogue/:id` : fiche d'un film avec ses infos, ses personnages et ses lieux
- `/personnages/:id` : fiche d'un personnage avec ses infos et ses films
- toute autre adresse : page 404

## Appels à l'API

Tous les appels sont dans `src/ghibli-api.js` :

- `/films` et `/films/:id`
- `/people` et `/people/:id`
- `/locations`

## Organisation

- `src/ghibli-api.js` : appels à l'API
- `src/components/` : barre de navigation, cartes des films, chargement, erreur
- `src/pages/` : une page par route

## Note

Le CSS a été fait avec l'aide d'une IA.
