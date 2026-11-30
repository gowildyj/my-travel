import { X } from "lucide-react";
import { useRef, useState } from "react";
import { useAppVersion } from "../../hooks/useAppVersion";
import { reloadApp } from "../../services/appVersion";
import { AppVersionContext } from "./appVersionContext";
import type { ReactNode } from "react";
import type { Page } from "../../types/travel";
import { AppHeader } from "./AppHeader";
import { BottomNavigation } from "./BottomNavigation";

type AppLayoutProps = {
    member: string;
    page: Page;
    pagePath: string;
    obscured: boolean;
    navigate: (page: Page) => void;
    onProfile: () => void;
    children: ReactNode;
};

export function AppLayout({
    member,
    page,
    pagePath,
    obscured,
    navigate,
    onProfile,
    children,
}: AppLayoutProps) {
    const update = useAppVersion();
    const shell = useRef<HTMLDivElement>(null);
    const [blocked, setBlocked] = useState<{
        path: string;
        reason: "draft" | "offline";
    } | null>(null);

    function refresh() {
        if (shell.current?.querySelector("form[data-unsaved-draft='true']")) {
            setBlocked({ path: pagePath, reason: "draft" });
            return;
        }
        if (!navigator.onLine) {
            setBlocked({ path: pagePath, reason: "offline" });
            return;
        }
        reloadApp();
    }

    return (
        <AppVersionContext.Provider value={{ ...update, refresh }}>
            <div ref={shell} className="app-shell" inert={obscured}>
                <AppHeader
                    member={member}
                    onHome={() => navigate("home")}
                    onProfile={onProfile}
                />
                {update.showBanner && (
                    <div className="app-update-banner">
                        <span role="status">새로운 버전이 있어요.</span>
                        <button
                            type="button"
                            className="text-link"
                            onClick={refresh}
                        >
                            업데이트
                        </button>
                        <button
                            type="button"
                            className="icon-button"
                            aria-label="업데이트 안내 닫기"
                            onClick={() => {
                                update.dismiss();
                                setBlocked(null);
                            }}
                        >
                            <X size={20} />
                        </button>
                    </div>
                )}
                {blocked?.path === pagePath && (
                    <p className="app-update-warning" role="status">
                        {blocked.reason === "draft"
                            ? "작성 중인 내용이 있어요. 내용을 추가하거나 입력을 비운 뒤 다시 시도해 주세요."
                            : "오프라인 상태예요. 연결 후 다시 시도해 주세요."}
                    </p>
                )}
                <main className="main-content" key={pagePath}>
                    {children}
                </main>
                <BottomNavigation page={page} navigate={navigate} />
            </div>
        </AppVersionContext.Provider>
    );
}
