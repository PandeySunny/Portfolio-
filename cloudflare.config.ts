import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "5b013ca525663479ea13fdf404f460d4",
  worker: defineWorker({
    name: "portfolio",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-02",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      enabled: true,
      logs: { enabled: true, headSamplingRate: 1 },
      traces: { enabled: true, headSamplingRate: 0.01 },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      RESEND_API_KEY: bindings.secret(),
      RESEND_FROM_EMAIL: bindings.text("Portfolio <onboarding@resend.dev>"),
      CONTACT_TO_EMAIL: bindings.text("pandeysunny7087@gmail.com"),
    },
  }),
});
