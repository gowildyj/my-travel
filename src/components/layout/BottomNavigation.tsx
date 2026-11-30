import { CalendarDays, Compass, House, LayoutGrid } from "lucide-react";
import type { Page } from "../../types/travel";

export function BottomNavigation({
    page,
    navigate,
}: {
    page: Page;
    navigate: (page: Page) => void;
}) {
    return (
        <nav className="bottom-nav" aria-label="주 메뉴">
            {[
                { key: "home" as const, title: "홈", icon: House },
                {
                    key: "schedule" as const,
                    title: "일정",
                    icon: CalendarDays,
                },
                { key: "explore" as const, title: "탐색", icon: Compass },
                {
                    key: "manage" as const,
                    title: "여행관리",
                    icon: LayoutGrid,
                },
            ].map((item) => (
                <button
                    key={item.key}
                    className={page === item.key ? "nav-active" : ""}
                    aria-current={page === item.key ? "page" : undefined}
                    onClick={() => navigate(item.key)}
                >
                    <item.icon
                        size={24}
                        strokeWidth={page === item.key ? 2.3 : 1.7}
                    />
                    <span>{item.title}</span>
                </button>
            ))}
        </nav>
    );
}
