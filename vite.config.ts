import path from "path";
import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      port: parseInt(env.VITE_APP_SERVER_PORT || "5005"),
      host: env.VITE_APP_SERVER_HOST || "localhost",
    },
    preview: {
      port: parseInt(env.VITE_APP_PREVIEW_PORT || "5006"),
      host: env.VITE_APP_PREVIEW_HOST || "localhost",
    },
  };
});
