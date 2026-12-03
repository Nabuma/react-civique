# Civique

Base d’une application de préparation à l’examen civique français, construite avec React, Vite et Tailwind CSS.

## Démarrer

```sh
npm install
npm run dev
```

Ouvrir l’adresse indiquée par Vite. Pour vérifier le projet :

```sh
npm run lint
npm run build
npm test
```

## Questions

Les questions sont chargées depuis `src/datas/qcm-civique-naturalisation-4-choix.json`. Deux modes sont disponibles :

- **Thème** : correction après chaque réponse et récapitulatif à la fin du thème.
- **Simulation** : 20 questions tirées au sort sans doublon parmi tous les thèmes, suivies du récapitulatif et des corrections. Une nouvelle simulation effectue un nouveau tirage.

La simulation est un outil d'entraînement indépendant, sans durée limite ni seuil de réussite. Une série en cours n'est pas conservée après avoir quitté la série ou rechargé la page.

Le dernier résultat de chaque thème terminé est enregistré dans le stockage local du navigateur. Le bilan global additionne les bonnes et mauvaises réponses de ces derniers résultats, et calcule le pourcentage sur leur nombre total de questions. Les simulations ne modifient pas ce suivi. Les résultats restent propres au navigateur et peuvent être effacés avec ses données de site.

Les questions proviennent du ministère de l'Intérieur ; les réponses suggérées sont attribuées à [leqcmcivique.fr](https://leqcmcivique.fr). Le fichier indique que les choix et explications ont été générés avec une IA, sont non officiels et ne sont pas intégralement vérifiés. Consulter ses métadonnées pour les informations de source et de licence.

Les questions, options et explications sont aussi affichées en coréen, en plus petit sous le français (`src/datas/qcm-civique-ko.json`, indexé par id de question). Cette traduction est générée par IA et n'a pas été vérifiée par un locuteur natif.
