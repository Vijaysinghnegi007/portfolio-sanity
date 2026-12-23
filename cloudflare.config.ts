import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "eed8a35286fafc0189d9eec5baabc287",

  worker: defineWorker({
    name: "portfolio",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-12",

    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },

    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: bindings.text(
        "QR_Jhk2eVeapfQjr3L37LxxsIomXbX20WPLLuiabYo",
      ),
    },
  }),
});
