import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
    HashRouter,
    Navigate,
    Route,
    Routes,
    useLocation,
    useNavigate,
} from "react-router-dom";
import type { Location } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { PageHeader } from "./components/common/PageHeader";
import { Toast } from "./components/common/Toast";
import { FamilySelector } from "./components/travel/FamilySelector";
import { currentTrip } from "./data/trips";
import { catalog } from "./data/yantai/catalog";
import { guideTopics } from "./data/yantai/destination";
import { foods } from "./data/yantai/foods";
import { initialReservations } from "./data/yantai/reservations";
import { phrasebook } from "./data/yantai/phrases";
import { useSaved } from "./hooks/useSaved";
import { BudgetPage } from "./pages/BudgetPage";
import { ChecklistPage } from "./pages/ChecklistPage";
import { DestinationPage } from "./pages/DestinationPage";
import { GuideDetailPage } from "./pages/GuideDetailPage";
import { PhraseDisplayPage } from "./pages/PhraseDisplayPage";
import { ExplorePage } from "./pages/ExplorePage";
import { HomePage } from "./pages/HomePage";
import { ItineraryPage } from "./pages/ItineraryPage";
import { ManagePage } from "./pages/ManagePage";
import { NotesPage } from "./pages/NotesPage";
import { PhrasesPage } from "./pages/PhrasesPage";
import { PlaceDetailPage } from "./pages/PlaceDetailPage";
import {
    ReservationDetailPage,
    ReservationsPage,
} from "./pages/ReservationsPage";
import type { ContentLink, TravelPhrase } from "./types/content";
import type { Page, Reservation, Section } from "./types/travel";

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

const destinationPath = `${tripPath}/destination`;
const phrasesPath = `${tripPath}/${sections.phrases.path}`;

const reservationsPath = `${tripPath}/${sections.reservations.path}`;

type DetailState = {
    background: Location;
    scroll: number;
    day: number;
    filter: string;
};

function detailPath({ kind, id }: ContentLink) {
    return `${tripPath}/${kind}/${id}`;
}

function TravelApp() {
    const location = useLocation();
    const go = useNavigate();
    const navigationState = location.state as DetailState | null;
    const [day, setDay] = useState(navigationState?.day ?? 0);
    const [filter, setFilter] = useState(navigationState?.filter ?? "전체");
    const [phraseFavorites, setPhraseFavorites] = useSaved<string[]>(
        `mt:phrase-favorites:${phrasebook.languageTag}`,
        [],
    );
    const [profileOpen, setProfileOpen] = useState(false);
    const [member, setMember] = useSaved("mt:member", "나");
    const [favorites, setFavorites] = useSaved<number[]>("mt:favorites", []);
    const [storedReservations, setStoredReservations] = useSaved<Reservation[]>(
        "mt:reservations",
        [],
    );
    const reservations = initialReservations
        .map(
            (item) =>
                storedReservations.find((saved) => saved.id === item.id) ??
                item,
        )
        .concat(
            storedReservations.filter(
                (saved) =>
                    !initialReservations.some((item) => item.id === saved.id),
            ),
        );

    function updateReservation(item: Reservation) {
        setStoredReservations((previous) => [
            ...previous.filter((saved) => saved.id !== item.id),
            item,
        ]);
    }

    const [toast, setToast] = useState("");

    const path = location.pathname.replace(/\/$/u, "");
    const selected = catalog.find((item) => detailPath(item) === path);
    const topic = guideTopics.find(
        (item) => `${destinationPath}/${item.id}` === path,
    );
    const phrase = phrasebook.phrases.find(
        (item) => `${phrasesPath}/${item.id}` === path,
    );
    const reservation = reservations.find(
        (item) => `${reservationsPath}/${item.id}` === path,
    );
    const detailFallback = selected
        ? pagePaths.explore
        : topic
          ? destinationPath
          : phrase
            ? phrasesPath
            : reservation
              ? reservationsPath
              : undefined;
    const detailState = detailFallback ? navigationState : null;
    const pageLocation =
        detailState?.background ??
        (detailFallback
            ? { ...location, pathname: detailFallback, search: "", hash: "" }
            : location);
    const pagePath = pageLocation.pathname;
    const page =
        pagePath === pagePaths.explore
            ? "explore"
            : pagePath === pagePaths.schedule
              ? "schedule"
              : pagePath === pagePaths.home || pagePath === destinationPath
                ? "home"
                : "manage";

    // The background route remains mounted while a detail is active.
    // Restore its exact scroll offset after the overlay releases the scroll lock.
    const previous = useRef<{ path: string; state: DetailState | null } | null>(
        null,
    );
    useLayoutEffect(() => {
        const prior = previous.current;
        previous.current = { path: pagePath, state: detailState };
        if (detailFallback) return;

        if (prior?.state?.background.pathname === pagePath) {
            window.scrollTo({ top: prior.state.scroll, behavior: "instant" });
        } else if (prior?.path !== pagePath) {
            window.scrollTo({ top: 0, behavior: "instant" });
        }
    }, [detailFallback, detailState, pagePath]);

    useEffect(() => {
        const original = window.history.scrollRestoration;
        window.history.scrollRestoration = "manual";
        return () => {
            window.history.scrollRestoration = original;
        };
    }, []);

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

    function openDetail(next: string) {
        go(next, {
            state:
                detailState ??
                ({
                    background: pageLocation,
                    scroll: window.scrollY,
                    day,
                    filter,
                } satisfies DetailState),
        });
    }

    function closeDetail() {
        if (detailState) go(-1);
        else if (detailFallback) go(detailFallback, { replace: true });
    }

    function openPhrase(item: TravelPhrase) {
        openDetail(`${phrasesPath}/${item.id}`);
    }

    function togglePhraseFavorite(id: string) {
        setPhraseFavorites((previous) =>
            previous.includes(id)
                ? previous.filter((value) => value !== id)
                : [...previous, id],
        );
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
        reservations: (
            <ReservationsPage
                reservations={reservations}
                onUpdate={updateReservation}
                onOpen={(id) => openDetail(`${reservationsPath}/${id}`)}
            />
        ),
        expenses: <BudgetPage />,
        shopping: <ChecklistPage key="shopping" isShopping />,
        phrases: (
            <PhrasesPage
                book={phrasebook}
                favorites={phraseFavorites}
                toggleFavorite={togglePhraseFavorite}
                onShow={openPhrase}
            />
        ),
    };

    const explorePage = (
        <ExplorePage
            filter={filter}
            setFilter={setFilter}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            setSelected={(item) => openDetail(detailPath(item))}
        />
    );

    return (
        <>
            <AppLayout
                member={member}
                page={page}
                pagePath={pagePath}
                obscured={Boolean(detailFallback) || profileOpen}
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
                                onDestination={() => go(destinationPath)}
                            />
                        }
                    />
                    <Route
                        path={pagePaths.schedule}
                        element={
                            <ItineraryPage
                                day={day}
                                setDay={setDay}
                                onDestination={(item) =>
                                    openDetail(detailPath(item))
                                }
                            />
                        }
                    />
                    <Route
                        path={destinationPath}
                        element={
                            <DestinationPage
                                onTopic={(id) =>
                                    openDetail(`${destinationPath}/${id}`)
                                }
                            />
                        }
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
                        element={<Navigate to={pagePaths.home} replace />}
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
                    key={selected.id}
                    item={selected}
                    book={phrasebook}
                    foods={foods}
                    onFood={(item) => openDetail(detailPath(item))}
                    onPhrase={openPhrase}
                    favorite={favorites.includes(selected.id)}
                    toggleFavorite={toggleFavorite}
                    copy={copy}
                    onClose={closeDetail}
                />
            )}
            {topic && <GuideDetailPage topic={topic} onClose={closeDetail} />}
            {phrase && (
                <PhraseDisplayPage
                    phrase={phrase}
                    languageTag={phrasebook.languageTag}
                    onClose={closeDetail}
                />
            )}
            {reservation && (
                <ReservationDetailPage
                    item={reservation}
                    onUpdate={updateReservation}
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
