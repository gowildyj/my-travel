export type AppVersion = {
    version: string;
    commit: string;
    builtAt: string;
};

declare const __APP_VERSION__: AppVersion;
export const runningVersion = __APP_VERSION__;

export function isDifferentBuild(version: AppVersion) {
    return (
        version.commit !== runningVersion.commit ||
        version.builtAt !== runningVersion.builtAt ||
        version.version !== runningVersion.version
    );
}

export async function fetchDeployedVersion(): Promise<AppVersion> {
    // The Pages deployment base resolves separately from the hash route.
    const url = new URL(
        `${import.meta.env.BASE_URL}version.json`,
        window.location.origin,
    );
    url.searchParams.set("t", String(Date.now()));
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);

    try {
        const response = await fetch(url, {
            cache: "no-store",
            signal: controller.signal,
        });
        if (!response.ok) throw new Error("Version request failed");
        const version: Partial<AppVersion> | null = await response.json();
        if (
            typeof version?.version !== "string" ||
            !version.version ||
            typeof version.commit !== "string" ||
            !/^[a-f0-9]{40,64}$/i.test(version.commit) ||
            typeof version.builtAt !== "string" ||
            !Number.isFinite(Date.parse(version.builtAt))
        ) {
            throw new Error("Invalid version metadata");
        }
        return {
            version: version.version,
            commit: version.commit,
            builtAt: version.builtAt,
        };
    } finally {
        window.clearTimeout(timeout);
    }
}

const reloadParam = "mt-reload";

export function reloadApp() {
    const url = new URL(window.location.href);
    url.searchParams.set(reloadParam, String(Date.now()));
    window.location.replace(url);
}

export function clearReloadParam() {
    const url = new URL(window.location.href);
    if (url.searchParams.has(reloadParam)) {
        url.searchParams.delete(reloadParam);
        window.history.replaceState(window.history.state, "", url);
    }
}
