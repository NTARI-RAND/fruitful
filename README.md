# Frontend

This directory hosts the web interfaces for Fruitful.

The Next.js listing form supports explicitly saved, browser-local drafts. See
[listing drafts](docs/listing-drafts.md) for usage, privacy limits, and checks.

## Chat browser tests

Install Playwright's Chromium browser before running the chat navigation tests
on a fresh checkout.

```sh
npm ci
npx playwright install chromium
npm run test:chat
```

## Sub-apps

- `app/` – Next.js site providing the main user interface.
- `chat-ui/` – Conversational interface built with Vite and React. See [chat-ui/ARCHITECTURE.md](chat-ui/ARCHITECTURE.md) for architectural details.

## Environment variables

Both sub-apps rely on environment variables to communicate with backend services.

### Next.js (`app/`)

- `NEXT_PUBLIC_BACKEND_URL` – Base URL for backend API requests.
- `NEXT_PUBLIC_API_KEY` – API key used to authorize requests from the Next.js site.
- `NEXT_PUBLIC_APPSYNC_GRAPHQL_ENDPOINT` – AppSync GraphQL endpoint URL.
- `NEXT_PUBLIC_APPSYNC_API_KEY` – API key for AppSync requests.

### Chat UI (`chat-ui/`)

- `VITE_API_BASE_URL` – Base URL for the API used by the chat interface.
- `VITE_API_KEY` – API key used by the chat interface.


## Marketplace availability

Failed listing requests show an error and retry action rather than demo inventory.
See [marketplace loading and recovery](docs/marketplace-loading.md) for behavior,
verification commands and integration scope.
