# Objectif B2

App Next.js pour passer de l'A2/B1 au B2 en anglais, à deux : plan de 10 semaines, conjugaison, dictées, oraux corrigés par Claude, et un onglet **Duo** pour voir la progression de l'autre.

Le design, les textes, les données et la logique viennent de `Objectif-B2.html` (gardé à la racine comme référence). Seuls les appels à `window.claude` ont été remplacés.

## Structure

| Fichier | Rôle |
|---|---|
| `app/markup.html` | Markup et styles d'origine, plus l'écran « Qui es-tu ? » et l'onglet Duo |
| `public/b2/app.js` | Script d'origine (TENSES, LESSONS, DICT, TOPICS, PLAN, TASKS…) + profils, Duo, voix, micro |
| `app/page.tsx` | Sert le markup et charge le script |
| `app/api/profiles` | `GET` liste des profils (avec leur état), `POST` création (juste un prénom) |
| `app/api/profiles/[profileId]` | `PATCH` renommer un profil |
| `app/api/state/[profileId]` | `GET` / `PUT` de l'objet `S` (même forme qu'avant) |
| `app/api/claude` | `POST` correction de l'oral (`kind: "oral"`) ou génération d'exos (`kind: "gen"`) |
| `public/manifest.webmanifest`, `public/icons/` | Installation sur l'écran d'accueil |

Stockage Redis (Upstash) : hash `b2:profiles`, clé `b2:state:<id>` par profil, compteurs `b2:ai:<jour>:<id>` et `b2:ai:<jour>:all` (expirent après 2 jours).

Limites Claude : **30 appels par profil et par jour**, **80 au total par jour** (jour UTC). Modèle `claude-sonnet-5-5`, effort `medium` pour garder des réponses rapides.

## Déployer sur Vercel

1. Pousse ce dossier sur un repo GitHub, puis sur [vercel.com/new](https://vercel.com/new) importe le repo (framework détecté : Next.js, aucun réglage à changer).
2. Dans le projet Vercel : **Storage → Create Database → Marketplace → Upstash → Redis**. Choisis une région proche, plan gratuit, puis **Connect** au projet. Vercel ajoute tout seul `KV_REST_API_URL` et `KV_REST_API_TOKEN` (ou `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`, les deux sont acceptés).
3. **Settings → Environment Variables** : ajoute `ANTHROPIC_API_KEY` (clé créée sur [platform.claude.com](https://platform.claude.com), section API keys) pour Production et Preview.
4. **Deployments → Redeploy** pour que les variables soient prises en compte.
5. Ouvre l'URL, crée les deux profils. Sur le téléphone : Safari → Partager → « Sur l'écran d'accueil » (iOS) ou Chrome → menu → « Installer l'application » (Android).

> L'app n'a pas de login : toute personne qui a l'URL peut voir et utiliser les profils. Garde le lien entre vous deux. Les compteurs Redis protègent la clé API.

## En local

```bash
npm install
cp .env.example .env.local   # puis remplis les variables
npm run dev
```

Avec la CLI Vercel, `vercel env pull .env.local` récupère directement les variables du projet.

`npm run icons` régénère les icônes (`scripts/make-icons.mjs`).

## Voix et micro

- Écoute : `speechSynthesis` du navigateur (voix en-US).
- Micro : Web Speech API (`webkitSpeechRecognition`, en-US). Le bouton 🎙 est caché si le navigateur ne la gère pas ; le clavier du téléphone peut dicter à la place.
