import { useEffect, useLayoutEffect, useState } from "react";
import {
    HashRouter,
    Navigate,
    Route,
    Routes,
    matchPath,
    useLocation,
    useNavigate,
} from "react-router-dom";
import type { Location } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { PageHeader } from "./components/common/PageHeader";
import { Toast } from "./components/common/Toast";
import { FamilySelector } from "./components/travel/FamilySelector";
import { currentTrip } from "./data/trips";
import { places } from "./data/yantai/places";
import { useSaved } from "./hooks/useSaved";
import { BudgetPage } from "./pages/BudgetPage";
import { ChecklistPage } from "./pages/ChecklistPage";
import { ExplorePage } from "./pages/ExplorePage";
import { HomePage } from "./pages/HomePage";
import { ItineraryPage } from "./pages/ItineraryPage";
import { ManagePage } from "./pages/ManagePage";
import { NotesPage } from "./pages/NotesPage";
import { PhrasesPage } from "./pages/PhrasesPage";
import { PlaceDetailPage } from "./pages/PlaceDetailPage";
import { ReservationsPage } from "./pages/ReservationsPage";
import type { Page, Place, Section } from "./types/travel";

const tripPath = `/trips/${currentTrip.id}`;
const pagePaths: Record<Page, string> = {
    home: tripPath,
    schedule: `${tripPath}/itinerary`,
    explore: `${tripPath}/explore`,
    manage: `${tripPath}/manage`,
};

const sections = {
    checklist: { path: "checklist", title: "체크리스트" },
    notes: { path: "notes", title: "여행 메모" },
    reservations: { path: "reservations", title: "예약 관리" },
    expenses: { path: "budget", title: "예산 및 지출" },
    shopping: { path: "shopping", title: "쇼핑 목록" },
    phrases: { path: "phrases", title: "여행 중국어" },
} satisfies Record<Section, { path: string; title: string }>;

const detailPattern = `${tripPath}/:category/:id`;

type DetailState = {
    exploreLocation: Location;
};

function detailPath(place: Place) {
    const category =
        place.category === "먹거리"
            ? "foods"
            : place.category === "식당 · 카페"
              ? "restaurants"
              : "places";
    return `${tripPath}/${category}/${place.id}`;
}

function TravelApp() {
    const location = useLocation();
    const go = useNavigate();
    const [day, setDay] = useState(0);
    const [filter, setFilter] = useState("전체");
    const [profileOpen, setProfileOpen] = useState(false);
    const [member, setMember] = useSaved("mt:member", "나");
    const [favorites, setFavorites] = useSaved<number[]>("mt:favorites", []);
    const [toast, setToast] = useState("");

    const match = matchPath(detailPattern, location.pathname);
    const selected =
        match &&
        places.find((place) => detailPath(place) === location.pathname);
    const detailState = selected
        ? (location.state as DetailState | null)
        : null;
    const pageLocation = detailState?.exploreLocation ?? location;
    const pagePath = pageLocation.pathname;
    const page =
        selected || pagePath === pagePaths.explore
            ? "explore"
            : pagePath === pagePaths.schedule
              ? "schedule"
              : pagePath === pagePaths.home
                ? "home"
                : "manage";

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [pagePath]);

    useEffect(() => {
        if (!toast) return;
        const timer = window.setTimeout(() => setToast(""), 2200);
        return () => window.clearTimeout(timer);
    }, [toast]);

    function navigate(next: Page) {
        if (location.pathname === pagePaths[next]) {
            window.scrollTo({ top: 0, behavior: "instant" });
            return;
        }
        go(pagePaths[next]);
    }

    function openSection(section: Section) {
        go(`${tripPath}/${sections[section].path}`);
    }

    function openDay(index: number) {
        setDay(index);
        navigate("schedule");
    }

    function explore(next: string) {
        setFilter(next);
        navigate("explore");
    }

    function openDetail(place: Place) {
        go(detailPath(place), {
            state: { exploreLocation: location } satisfies DetailState,
        });
    }

    function closeDetail() {
        if (detailState) go(-1);
        else go(pagePaths.explore, { replace: true });
    }

    function toggleFavorite(id: number) {
        setFavorites((previous) =>
            previous.includes(id)
                ? previous.filter((value) => value !== id)
                : [...previous, id],
        );
    }

    async function copy(text: string) {
        try {
            await navigator.clipboard.writeText(text);
            setToast("복사했어요");
        } catch {
            setToast("복사할 수 없습니다. 텍스트를 길게 눌러 복사하세요.");
        }
    }

    const sectionPages: Record<Section, React.ReactNode> = {
        checklist: <ChecklistPage key="checklist" />,
        notes: <NotesPage />,
        reservations: <ReservationsPage />,
        expenses: <BudgetPage member={member} />,
        shopping: <ChecklistPage key="shopping" isShopping />,
        phrases: <PhrasesPage copy={copy} />,
    };

    const explorePage = (
        <ExplorePage
            filter={filter}
            setFilter={setFilter}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            setSelected={openDetail}
        />
    );

    return (
        <>
            <AppLayout
                member={member}
                page={page}
                pagePath={pagePath}
                obscured={Boolean(selected) || profileOpen}
                navigate={navigate}
                onProfile={() => setProfileOpen(true)}
            >
                <Routes location={pageLocation}>
                    <Route
                        path={pagePaths.home}
                        element={
                            <HomePage
                                navigate={navigate}
                                openDay={openDay}
                                explore={explore}
                                openSection={openSection}
                            />
                        }
                    />
                    <Route
                        path={pagePaths.schedule}
                        element={<ItineraryPage day={day} setDay={setDay} />}
                    />
                    <Route path={pagePaths.explore} element={explorePage} />
                    <Route
                        path={pagePaths.manage}
                        element={
                            <ManagePage
                                member={member}
                                setMember={setMember}
                                openSection={openSection}
                            />
                        }
                    />
                    {Object.entries(sections).map(
                        ([section, { path, title }]) => (
                            <Route
                                key={section}
                                path={`${tripPath}/${path}`}
                                element={
                                    <>
                                        <PageHeader
                                            title={title}
                                            onBack={() => navigate("manage")}
                                        />
                                        {sectionPages[section as Section]}
                                    </>
                                }
                            />
                        ),
                    )}
                    <Route
                        path="*"
                        element={
                            selected ? (
                                explorePage
                            ) : (
                                <Navigate to={pagePaths.home} replace />
                            )
                        }
                    />
                </Routes>
            </AppLayout>
            {profileOpen && (
                <FamilySelector
                    member={member}
                    setMember={setMember}
                    onClose={() => setProfileOpen(false)}
                />
            )}
            {selected && (
                <PlaceDetailPage
                    selected={selected}
                    favorite={favorites.includes(selected.id)}
                    toggleFavorite={toggleFavorite}
                    copy={copy}
                    onClose={closeDetail}
                />
            )}
            {toast && <Toast toast={toast} />}
        </>
    );
}

export default function App() {
    return (
        <HashRouter>
            <TravelApp />
        </HashRouter>
    );
}
