import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths"; import svgr from 'vite-plugin-svgr';

export default defineConfig({
  // Zorgt dat de <script src="..."> en <link href="..."> in je index.html kloppen
  base: "/play/os2026/",
  server: {
    // Dit zorgt dat de dev-server snapt dat hij op dit pad moet serveren
    origin: "http://localhost:5173",
  },
  plugins: [
    reactRouter(),
    tsconfigPaths(),
    svgr(),
  ],
});
