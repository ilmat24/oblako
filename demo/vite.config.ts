import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const kit = fileURLToPath(new URL("..", import.meta.url));

// The demo uses the kit straight from the repo root, as "oblako".
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^oblako$/, replacement: `${kit}index.ts` },
      { find: /^oblako\/(.*)$/, replacement: `${kit}$1` },
    ],
    dedupe: ["react", "react-dom", "@phosphor-icons/react"],
  },
  server: { port: 5310 },
});
