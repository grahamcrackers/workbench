import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

// https://vite.dev/config/
export default defineConfig({
    base: "./",
    plugins: [tsconfigPaths(), react(), tailwindcss()],
    optimizeDeps: { exclude: ["fsevents"] },
    build: {
        rollupOptions: {
            external: ["fs/promises"],
            output: {
                experimentalMinChunkSize: 3500,
            },
        },
    },
});
