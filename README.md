# vinext app

This project was created with create-vinext-app.

## Scripts

- `pnpm run dev` starts the vinext dev server.
- `pnpm run build` builds the Cloudflare Worker output.
- `pnpm run start` previews the built Worker locally.
- `pnpm run deploy` deploys the Cloudflare Worker.

## Auth0 configuration

Set `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID`, `AUTH0_CLIENT_SECRET`, `AUTH0_SECRET`,
and `APP_BASE_URL` in the uncommitted `.env` file for local development. These
are declared as Worker secret bindings in `cloudflare.config.ts`. If a
`.dev.vars` file exists, it takes precedence over `.env`.

For deployment, configure the same bindings on the application Worker using
Cloudflare secrets. See the [vinext deployment guide](https://vinext.dev/docs/deploying/cloudflare#environment-variables-and-secrets)
for first-deploy and secret-update instructions.

Page requests require an Auth0 session; unauthenticated visitors are redirected
to `/auth/login`. Auth0 routes remain public. API routes are not protected by
this redirect and must verify the session and permissions themselves. Server
actions and data access must also enforce authorization independently.

