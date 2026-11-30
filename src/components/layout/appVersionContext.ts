import { createContext } from "react";
import type { useAppVersion } from "../../hooks/useAppVersion";

type AppVersionControls = ReturnType<typeof useAppVersion> & {
    refresh: () => void;
};

export const AppVersionContext = createContext<AppVersionControls | null>(null);
