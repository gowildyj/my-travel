import { useCallback, useEffect, useRef, useState } from "react";
import {
    clearReloadParam,
    fetchDeployedVersion,
    isDifferentBuild,
    runningVersion,
} from "../services/appVersion";

const AUTO_CHECK_INTERVAL = 60_000;
type CheckResult =
    "current" | "available" | "offline" | "error" | "development";

export function useAppVersion() {
    const [available, setAvailable] = useState(false);
    const [dismissed, setDismissed] = useState(false);
    const [checking, setChecking] = useState(false);
    const [lastCheckedAt, setLastCheckedAt] = useState<number | null>(null);
    const [manualResult, setManualResult] = useState<CheckResult | null>(null);
    const lastStartedAt = useRef<number | null>(null);
    const inFlight = useRef<Promise<CheckResult> | null>(null);

    const check = useCallback((manual = false) => {
        if (inFlight.current) return inFlight.current;
        if (!import.meta.env.PROD)
            return Promise.resolve<CheckResult>("development");
        if (!navigator.onLine) return Promise.resolve<CheckResult>("offline");

        const now = Date.now();
        if (
            !manual &&
            lastStartedAt.current !== null &&
            now - lastStartedAt.current < AUTO_CHECK_INTERVAL
        )
            return;

        lastStartedAt.current = now;
        setChecking(true);
        const request = fetchDeployedVersion()
            .then((version): CheckResult => {
                const different = isDifferentBuild(version);
                setAvailable(different);
                return different ? "available" : "current";
            })
            .catch((): CheckResult => "error")
            .finally(() => {
                inFlight.current = null;
                setLastCheckedAt(Date.now());
                setChecking(false);
            });
        inFlight.current = request;
        return request;
    }, []);

    useEffect(() => {
        clearReloadParam();
        let wasHidden = document.visibilityState === "hidden";
        function onVisibilityChange() {
            if (document.visibilityState === "hidden") {
                wasHidden = true;
            } else if (wasHidden && document.visibilityState === "visible") {
                wasHidden = false;
                setDismissed(false);
                void check();
            }
        }
        function onOnline() {
            void check();
        }
        if (!wasHidden) void check();
        document.addEventListener("visibilitychange", onVisibilityChange);
        window.addEventListener("online", onOnline);
        return () => {
            document.removeEventListener(
                "visibilitychange",
                onVisibilityChange,
            );
            window.removeEventListener("online", onOnline);
        };
    }, [check]);

    async function checkManually() {
        setManualResult(null);
        const result = await check(true);
        if (result) setManualResult(result);
    }

    return {
        version: runningVersion,
        checking,
        available,
        showBanner: available && !dismissed,
        dismiss: () => setDismissed(true),
        lastCheckedAt,
        manualResult,
        checkManually,
    };
}
