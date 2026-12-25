# Desktop (Electron)

Electron shell that opens the web app (`apps/next`) in a desktop window. The target URL is read from `.env`.

## Setup

Dependencies are installed at the workspace root (`clients/`):

```sh
yarn install
```

## Configuration

Edit `apps/desktop/.env`:

```env
APP_URL=http://localhost:3000
```

`APP_URL` (or `WEB_URL` / `NEXT_PUBLIC_APP_URL`) can also be passed as an environment variable and takes precedence over `.env`. If no URL is set, `http://localhost:$PORT` (default `http://localhost:3000`) is used.

When packaged, `resources/.env` next to the app bundle is read first, so the URL can be changed without rebuilding.

## Run

Start the web app first, then the desktop shell:

```sh
# from clients/
yarn web                 # or: yarn workspace next-app dev
yarn desktop             # electron .
```

## Build

```sh
yarn desktop:build       # electron-builder (dmg/zip, nsis, AppImage)
yarn workspace desktop pack
```
