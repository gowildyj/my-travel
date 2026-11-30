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
    return (
        <div className="app-shell" inert={obscured}>
            <AppHeader
                member={member}
                onHome={() => navigate("home")}
                onProfile={onProfile}
            />
            <main className="main-content" key={pagePath}>
                {children}
            </main>
            <BottomNavigation page={page} navigate={navigate} />
        </div>
    );
}
