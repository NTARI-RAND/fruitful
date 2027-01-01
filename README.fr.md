> Traduction communautaire (brouillon) — politique NTARI P2-002, Diffusion
> multilingue mondiale. Source : README.md (original anglais, instantané du
> 2026-12-31). Brouillon communautaire assisté par machine, en attente de
> relecture par le mainteneur régional conformément au P2-002 §3.1. Les
> spécifications techniques de base restent en anglais conformément au §2.2.
>
> Vous avez remarqué une erreur de traduction ? N'hésitez pas à la corriger
> vous-même : forkez le dépôt <https://github.com/NTARI-RAND/fruitful> et ouvrez
> une pull request. Les corrections de traduction sont des contributions
> précieuses, tout autant que le code.

# Fruitful

Fruitful est une application Next.js unique. Exécutez-la depuis la racine du dépôt. Les
routes se trouvent dans `app/`, y compris le chat dans `app/chat/`.

Le formulaire d'annonce prend en charge des brouillons sauvegardés explicitement et locaux
au navigateur. Voir [brouillons d'annonce](docs/listing-drafts.md) pour l'utilisation,
les limites de confidentialité et les vérifications.

## Exécution en local

Installez les dépendances avec `npm ci`. Pour utiliser un backend particulier, créez
`.env.local` à la racine du dépôt et définissez-y l'URL de base de son API.

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Utilisez la base d'API de votre backend, y compris tout préfixe de chemin qu'il exige,
sans barre oblique finale. Le client d'API partagé et les requêtes d'annonces de la page
d'accueil se rabattent sur `http://localhost:5000` lorsque la variable n'est pas définie.

Démarrez le serveur de développement avec `npm run dev`. Pour la production, définissez
`NEXT_PUBLIC_API_URL` avant d'exécuter `npm run build`. La compilation intègre la valeur
dans le bundle du navigateur, de sorte que changer l'URL du backend exige une nouvelle
compilation.

Si `NEXT_PUBLIC_API_KEY` est définie, le client d'API partagé l'envoie comme en-tête
`X-API-Key`. Les deux valeurs `NEXT_PUBLIC_*` sont visibles par les utilisateurs du
navigateur. Conservez les clés privilégiées et les autres secrets sur le serveur.

## Tests du chat dans le navigateur

Installez le navigateur Chromium de Playwright avant d'exécuter les tests de navigation du
chat sur une copie de travail fraîche.

```sh
npm ci
npx playwright install chromium
npm run test:chat
```

## Disponibilité de la place de marché

Les requêtes d'annonces en échec affichent une erreur et une action de nouvelle tentative
plutôt qu'un inventaire de démonstration. Voir
[chargement et reprise de la place de marché](docs/marketplace-loading.md) pour le
comportement, les commandes de vérification et le périmètre d'intégration.
