import type { Config } from "@react-router/dev/config";

export default {
  // Config options...
  // Server-side render by default, to enable SPA mode set this to `false`
  // I need spa mode, because I don't have access to node on my shared server
  ssr: false,
  // Vertel de router wat de basis-URL is voor de navigatie
  basename: "/play/os2026/",
} satisfies Config;
