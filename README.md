# Malick's Side Quest Starter Pack

Dépôt : [github.com/M-R1k/secret_santa](https://github.com/M-R1k/secret_santa)

Mini-expérience web statique (inventaire RPG) offerte via QR code dans un coffret Secret Santa personnalisé.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion
- Persistance `localStorage` (pas de backend)

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir l’URL affichée (souvent `http://localhost:5173`).

## Build production

```bash
npm run build
npm run preview
```

Sur Windows, si une stratégie de sécurité bloque les binaires Rollup natifs (`.node`), le projet utilise déjà un override npm vers `@rollup/wasm-node`. En cas d’échec, relancer `npm install` puis `npm run build`.

## Personnalisation

| Fichier | Contenu |
|--------|---------|
| `src/config/player.ts` | Fiche personnage, compétences |
| `src/config/inventory.ts` | 6 objets du coffret |
| `src/config/library.ts` | Livres et descriptions |
| `src/config/bass.ts` | Quête basse et morceaux |
| `src/config/finale.ts` | Message final signé |
| `src/config/intro.ts` | Texte d’intro « boot » |
| `src/config/site.ts` | Clé localStorage, URL par défaut |

Illustrations pixel : `src/components/illustrations/ItemIllustrations.tsx`.

## Pousser le code vers GitHub

Depuis le dossier du projet (première fois) :

```powershell
cd C:\Users\Admin\Downloads\secret_santa
git init
git branch -M main
git remote add origin https://github.com/M-R1k/secret_santa.git
git add .
git commit -m "Malick's Side Quest Starter Pack — expérience Secret Santa"
git push -u origin main
```

Si le dépôt distant contient déjà un README initial : `git pull origin main --rebase` avant le push, ou fusionner selon ton cas.

## Déploiement (Vercel ou Netlify)

1. Importer le dépôt [M-R1k/secret_santa](https://github.com/M-R1k/secret_santa) sur Vercel ou Netlify.
2. **Vercel** : framework Vite, build `npm run build`, output `dist`.
3. **Netlify** : `netlify.toml` déjà configuré.
4. Définir la variable d’environnement `VITE_SITE_URL` = URL publique finale (pour liens OG optionnels).

Le site envoie `noindex` (`index.html` + `public/robots.txt`).

## QR code imprimable

Après déploiement, générer le QR avec l’URL de production :

```bash
# Windows PowerShell
$env:SITE_URL="https://votre-url.vercel.app"
npm run generate-qr
```

Fichiers créés dans `qr-output/` :

- `malick-side-quest-qr.svg`
- `malick-side-quest-qr.png` (1024 px, correction H)

Copier `.env.example` vers `.env` pour le développement local si besoin.

## Fonctionnalités

- Intro type terminal (passable)
- Profil RPG + jauges
- Inventaire 6 objets → quêtes (tricot, bibliothèque, basse, terminal, potion, finale)
- Bibliothèque avec marqueurs « À lire » / « Déjà lu » (local)
- Terminal interactif + raccourcis tactiles
- Code Konami + étoile (5 taps) → succès caché
- Finale + particules après 6 objets explorés
- Reset progression

## Licence / usage

Projet privé cadeau — ne pas indexer publiquement.