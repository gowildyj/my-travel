import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command }) => {
    const { version } = JSON.parse(
        readFileSync(new URL("./package.json", import.meta.url), "utf8"),
    ) as { version: string };
    const metadata = {
        version,
        commit:
            command === "build"
                ? process.env.GITHUB_SHA ||
                  execFileSync("git", ["rev-parse", "HEAD"], {
                      encoding: "utf8",
                  }).trim()
                : "development",
        builtAt: new Date().toISOString(),
    };

    return {
        base: "/my-travel/",
        define: { __APP_VERSION__: JSON.stringify(metadata) },
        plugins: [
            react(),
            tailwindcss(),
            {
                name: "app-version-metadata",
                apply: "build",
                generateBundle() {
                    this.emitFile({
                        type: "asset",
                        fileName: "version.json",
                        source: JSON.stringify(metadata, null, 2) + "\n",
                    });
                },
            },
        ],
    };
});
