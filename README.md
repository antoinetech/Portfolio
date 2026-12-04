# Portfolio d'Antoine Bernard

Site vitrine bilingue (FR/EN) qui présente mes deux facettes : développeur logiciel et pentester junior.
Fait avec [Astro](https://astro.build), sans framework CSS.

## Lancer le site en local

Il faut Node.js 22 ou plus.

```bash
npm install
npm run dev        # http://localhost:4321
```

`npm run build` génère le site final dans `dist/`, et `npm run preview` permet de le tester.

## Modifier le contenu

| Je veux changer…                         | Fichier                         |
|------------------------------------------|---------------------------------|
| Textes, expériences, projets, liens      | `src/data/profile.ts`           |
| Mise en page                             | `src/pages/index.astro`         |
| Couleurs, polices, styles                | `src/styles/global.css`         |
| Bascule dev/cyber, langue, ligne du hero | `src/scripts/site.ts`           |
| Photo, aperçu de lien, favicon           | `public/antoine.webp`, `public/og.jpg`, `public/favicon.svg` et `favicon.png` |

Chaque texte s'écrit en deux langues : `{ fr: '…', en: '…' }`.

Astuces :
- `?mode=cyber` dans l'URL ouvre directement le côté cyber (pratique à envoyer à un recruteur cyber).
- `?lang=en` force l'anglais.

## Le labo (démos à venir)

La section « Labo » est marquée « en construction ». Pour ajouter une vraie démo plus tard :
- projets C/C++ : compilation en WebAssembly avec Emscripten ;
- Python : Pyodide ;
- Jardineo : `flutter build web`, puis intégration dans une page ;
- démos qui ont besoin d'un serveur : conteneurs Docker isolés.

## Mise en ligne

Mis en ligne via Github gratuitement.
