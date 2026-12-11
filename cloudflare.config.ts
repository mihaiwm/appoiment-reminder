import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersResponseStoreServiceBindingConfig } from "@vinext/cloudflare/cache/config";

const responseStore = await createWorkersResponseStoreServiceBindingConfig({
  worker: {
    name: "appoiment-reminder-response-store",
    compatibilityDate: "2026-12-11",
    compatibilityFlags: ["nodejs_compat"],
  },
  bucket: "appoiment-reminder-response-store-cache-bodies",
});

export const responseStoreServiceBinding = responseStore.serviceBindingWorker;

export default defineConfig({
  worker: defineWorker({
    ...responseStore.applicationWorker,
    name: "appoiment-reminder",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-11",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...responseStore.applicationWorker.env,
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      DB: bindings.d1({
        name: "demo-project",
        id: "f4402acb-2374-4d76-be58-f7bca9a7d03d",
        dev: { remote: true },
      }),
      AUTH0_DOMAIN: bindings.secret(),
      AUTH0_CLIENT_ID: bindings.secret(),
      AUTH0_CLIENT_SECRET: bindings.secret(),
      AUTH0_SECRET: bindings.secret(),
      APP_BASE_URL: bindings.secret(),
    },
  }),
});
