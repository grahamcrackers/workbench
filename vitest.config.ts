import { mergeConfig } from "vitest/config";

import viteConfig from "./vite.config";
export default mergeConfig(viteConfig, {
    test: {
        coverage: {
            provider: "v8",
            reporter: ["text", "html"],
            include: ["src/**"],
            exclude: [
                "src/testing/**",
                "src/types/**",
                "src/**/*.stories.tsx",
                "src/**/*.stories.ts",
                "src/**/index.ts",
                "src/main.tsx",
            ],
        },
    },
});
